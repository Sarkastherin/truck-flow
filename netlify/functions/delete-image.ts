import type { Handler, HandlerEvent } from "@netlify/functions";
import {
  AuthError,
  extractBearerToken,
  verifyGoogleIdentity,
} from "./utils/googleAuth";
import { readSheetValues, SheetsError } from "./utils/sheetsClient";
import {
  destroyManySequential,
  type CloudinaryDeleteStatus,
} from "./utils/cloudinaryDelete";
import {
  SHEET_NAMES_INVENTARIO,
  SHEET_NAMES_USUARIOS,
  getCompleteSheetRange,
} from "../../app/backend/Database/SheetsConfig";
import { getDataInJSONFormat } from "../../app/backend/Database/helperTransformData";
import type { SheetCellValue } from "../../app/backend/Database/apiGoogleSheets";

const MAX_IMAGES = 10;
/** Presupuesto total de la operación (auth + sheets + destroys + respuesta). */
const TOTAL_BUDGET_MS = 8000;
/** Margen para construir y devolver la respuesta JSON. */
const RESPONSE_RESERVE_MS = 500;
/** Deadline operacional: no iniciar nada nuevo cuando se agota. */
const OPERATIONAL_BUDGET_MS = TOTAL_BUDGET_MS - RESPONSE_RESERVE_MS;
const PUBLIC_ID_MAX = 255;
const CARROCERIA_ID_MAX = 100;
const PUBLIC_ID_PATTERN = /^[A-Za-z0-9_\-/.]+$/;
const SUCCESS_STATUSES: ReadonlySet<string> = new Set([
  "deleted",
  "already_absent",
]);

type ImageInput = {
  public_id?: unknown;
  carroceria_usada_id?: unknown;
};

type ImageResultStatus =
  | CloudinaryDeleteStatus
  | "not_registered"
  | "wrong_carroceria"
  | "ambiguous_record";

type ImageResult = {
  public_id: string;
  status: ImageResultStatus;
};

type FotoRow = {
  id?: string;
  public_id?: string;
  carroceria_usada_id?: string;
};

type AllowedUser = {
  email: string;
  role: string;
  active: boolean;
};

type ApiErrorBody = {
  code: string;
  error: string;
};

type ApiOkBody = {
  results: ImageResult[];
  summary: { succeeded: number; failed: number };
};

const ALLOWED_ROLES: ReadonlySet<string> = new Set(["ADMIN", "SELLER"]);

function json(statusCode: number, body: ApiErrorBody | ApiOkBody) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(body),
  };
}

function errorResponse(statusCode: number, code: string, message: string) {
  console.error(`[delete-image] ${code}: ${message}`);
  return json(statusCode, { code, error: message });
}

function parseBody(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function validateImageInput(
  value: unknown,
  index: number,
): { public_id: string; carroceria_usada_id: string } | string {
  if (!value || typeof value !== "object") {
    return `images[${index}] debe ser un objeto`;
  }
  const { public_id, carroceria_usada_id } = value as ImageInput;

  if (typeof public_id !== "string" || public_id.length === 0) {
    return `images[${index}].public_id inválido`;
  }
  if (public_id.length > PUBLIC_ID_MAX) {
    return `images[${index}].public_id demasiado largo`;
  }
  if (!PUBLIC_ID_PATTERN.test(public_id)) {
    return `images[${index}].public_id con caracteres no permitidos`;
  }
  const segments = public_id.split("/");
  if (
    segments.some(
      (segment) => segment.length === 0 || /^\.{1,}$/.test(segment),
    )
  ) {
    return `images[${index}].public_id con segmentos no permitidos`;
  }

  if (
    typeof carroceria_usada_id !== "string" ||
    carroceria_usada_id.length === 0
  ) {
    return `images[${index}].carroceria_usada_id inválido`;
  }
  if (carroceria_usada_id.length > CARROCERIA_ID_MAX) {
    return `images[${index}].carroceria_usada_id demasiado largo`;
  }

  return { public_id, carroceria_usada_id };
}

async function loadAllowedUser(
  accessToken: string,
  email: string,
  timeoutMs: number,
): Promise<AllowedUser> {
  const spreadsheetId = process.env.SHEET_ID_USUARIOS;
  if (!spreadsheetId) {
    throw new SheetsError(
      "SHEETS_BAD_REQUEST",
      "SHEET_ID_USUARIOS no está configurada en el servidor",
      502,
    );
  }

  const range = getCompleteSheetRange(SHEET_NAMES_USUARIOS)[0];
  const rows = await readSheetValues(
    accessToken,
    spreadsheetId,
    range,
    timeoutMs,
  );
  const users = getDataInJSONFormat<{
    email?: string;
    role?: string;
    active?: boolean;
  }>(rows as SheetCellValue[][]);

  const normalizedEmail = email.trim().toLowerCase();
  const matches = users.filter(
    (item) =>
      typeof item.email === "string" &&
      item.email.trim().toLowerCase() === normalizedEmail,
  );

  if (matches.length === 0) {
    throw new AuthError(
      "USER_NOT_ALLOWED",
      "Usuario no registrado en el sistema",
      403,
    );
  }

  if (matches.length > 1) {
    console.error(
      `[delete-image] USER_AMBIGUOUS email=${normalizedEmail} matches=${matches.length}`,
    );
    throw new AuthError(
      "USER_AMBIGUOUS",
      "Email duplicado en la hoja de usuarios",
      403,
    );
  }

  const user = matches[0];
  const rawActive = user.active as unknown;
  const active =
    rawActive === true ||
    rawActive === "true" ||
    rawActive === 1 ||
    rawActive === "1";
  if (!active) {
    throw new AuthError("USER_NOT_ALLOWED", "Usuario inactivo", 403);
  }

  const role = String(user.role ?? "").trim().toUpperCase();
  if (!ALLOWED_ROLES.has(role)) {
    throw new AuthError(
      "USER_NOT_ALLOWED",
      "Rol no autorizado para eliminar imágenes",
      403,
    );
  }

  return { email: normalizedEmail, role, active: true };
}

function resolveOwnership(
  images: readonly { public_id: string; carroceria_usada_id: string }[],
  fotoRows: FotoRow[],
): {
  preStatus: Map<string, ImageResultStatus>;
  candidates: { public_id: string; carroceria_usada_id: string }[];
} {
  const preStatus = new Map<string, ImageResultStatus>();
  const candidates: { public_id: string; carroceria_usada_id: string }[] = [];

  for (const image of images) {
    const matches = fotoRows.filter(
      (row) =>
        typeof row.public_id === "string" &&
        row.public_id === image.public_id,
    );

    if (matches.length === 0) {
      preStatus.set(image.public_id, "not_registered");
      continue;
    }

    if (matches.length > 1) {
      // Registros duplicados/inconsistentes en la hoja: no eliminar.
      preStatus.set(image.public_id, "ambiguous_record");
      continue;
    }

    const only = matches[0];
    if (
      typeof only.carroceria_usada_id !== "string" ||
      only.carroceria_usada_id !== image.carroceria_usada_id
    ) {
      preStatus.set(image.public_id, "wrong_carroceria");
      continue;
    }

    candidates.push(image);
  }

  return { preStatus, candidates };
}

export const handler: Handler = async (event: HandlerEvent) => {
  // Presupuesto total desde el inicio de la request (incluye respuesta).
  const startedAt = Date.now();
  const operationalDeadlineAt = startedAt + OPERATIONAL_BUDGET_MS;
  const remainingMs = () => operationalDeadlineAt - Date.now();

  if (event.httpMethod !== "POST") {
    return errorResponse(405, "METHOD_NOT_ALLOWED", "Método no permitido");
  }

  const token = extractBearerToken(
    event.headers?.authorization ??
      event.headers?.Authorization ??
      event.headers?.AUTHORIZATION,
  );
  if (!token) {
    return errorResponse(
      401,
      "TOKEN_MISSING",
      "Falta el encabezado Authorization Bearer",
    );
  }

  const parsed = parseBody(event.body);
  if (parsed === null || parsed === undefined || typeof parsed !== "object") {
    return errorResponse(400, "INVALID_BODY", "Cuerpo JSON inválido");
  }

  const imagesRaw = (parsed as { images?: unknown }).images;
  if (!Array.isArray(imagesRaw)) {
    return errorResponse(
      400,
      "INVALID_BODY",
      "El campo images debe ser un array",
    );
  }
  if (imagesRaw.length === 0) {
    return errorResponse(400, "INVALID_BODY", "El array images está vacío");
  }
  if (imagesRaw.length > MAX_IMAGES) {
    return errorResponse(
      413,
      "TOO_MANY_IMAGES",
      `Máximo ${MAX_IMAGES} imágenes por solicitud`,
    );
  }

  const validated: { public_id: string; carroceria_usada_id: string }[] = [];
  for (let i = 0; i < imagesRaw.length; i++) {
    const result = validateImageInput(imagesRaw[i], i);
    if (typeof result === "string") {
      return errorResponse(400, "INVALID_BODY", result);
    }
    validated.push(result);
  }

  const seen = new Set<string>();
  for (const image of validated) {
    if (seen.has(image.public_id)) {
      return errorResponse(
        400,
        "DUPLICATE_PUBLIC_ID",
        `public_id duplicado en la solicitud: ${image.public_id}`,
      );
    }
    seen.add(image.public_id);
  }

  try {
    const identity = await verifyGoogleIdentity(token, remainingMs());
    const user = await loadAllowedUser(
      token,
      identity.email,
      remainingMs(),
    );

    const inventoryId = process.env.SHEET_ID_INVENTARIO;
    if (!inventoryId) {
      throw new SheetsError(
        "SHEETS_BAD_REQUEST",
        "SHEET_ID_INVENTARIO no está configurada en el servidor",
        502,
      );
    }

    const fotosRange = getCompleteSheetRange(SHEET_NAMES_INVENTARIO).find(
      (range) => range.startsWith(`${SHEET_NAMES_INVENTARIO.fotos}!`),
    );
    if (!fotosRange) {
      throw new SheetsError(
        "SHEETS_BAD_REQUEST",
        "Rango de hoja fotos no definido",
        502,
      );
    }

    const fotoRowsRaw = await readSheetValues(
      token,
      inventoryId,
      fotosRange,
      remainingMs(),
    );
    const fotoRows = getDataInJSONFormat<FotoRow>(
      fotoRowsRaw as SheetCellValue[][],
    );

    const { preStatus, candidates } = resolveOwnership(validated, fotoRows);

    // Deadline operacional global: no excede el margen de respuesta.
    const destroyOutcomes = await destroyManySequential(
      candidates.map((item) => item.public_id),
      operationalDeadlineAt,
    );

    const results: ImageResult[] = validated.map((image) => {
      const pre = preStatus.get(image.public_id);
      if (pre) {
        return { public_id: image.public_id, status: pre };
      }
      const outcome = destroyOutcomes.get(image.public_id);
      if (!outcome) {
        return {
          public_id: image.public_id,
          status: "not_processed",
        };
      }
      if (
        (outcome.status === "cloudinary_error" ||
          outcome.status === "timeout") &&
        outcome.error
      ) {
        console.error(
          `[delete-image] ${outcome.status} public_id=${image.public_id}: ${outcome.error}`,
        );
      }
      return { public_id: image.public_id, status: outcome.status };
    });

    const succeeded = results.filter((item) =>
      SUCCESS_STATUSES.has(item.status),
    ).length;

    console.info(
      `[delete-image] user=${user.email} role=${user.role} total=${results.length} succeeded=${succeeded} failed=${results.length - succeeded} elapsed=${Date.now() - startedAt}ms`,
    );

    return json(200, {
      results,
      summary: { succeeded, failed: results.length - succeeded },
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return errorResponse(error.statusCode, error.code, error.message);
    }
    if (error instanceof SheetsError) {
      return errorResponse(error.statusCode, error.code, error.message);
    }
    // Nunca exponer el mensaje de una excepción no tipada al frontend.
    console.error("[delete-image] unexpected error", error);
    return json(500, {
      code: "INTERNAL_ERROR",
      error: "Error interno del servidor",
    });
  }
};
