import type { SheetCellValue } from "../../../app/backend/Database/apiGoogleSheets";

export class SheetsError extends Error {
  readonly code: string;
  readonly statusCode: number;

  constructor(code: string, message: string, statusCode: number) {
    super(message);
    this.name = "SheetsError";
    this.code = code;
    this.statusCode = statusCode;
  }
}

type GoogleErrorDetail = {
  reason?: string;
  message?: string;
  metadata?: Record<string, string>;
};

type GoogleErrorBody = {
  error?: {
    code?: number;
    message?: string;
    status?: string;
    details?: GoogleErrorDetail[];
  };
};

const DEFAULT_SHEETS_TIMEOUT_MS = 3000;

function isAbortLike(error: unknown): boolean {
  return (
    error instanceof DOMException &&
    (error.name === "TimeoutError" || error.name === "AbortError")
  );
}

/**
 * Señales fiables de que el fallo es de scope OAuth (token del usuario):
 * 1. Mensaje canónico de Google.
 * 2. metadata estructurada con clave "scope" en ErrorInfo (no solo /scope/ en texto).
 * Un 403 sin estas señales es acceso al documento (infra/config), no scope.
 */
function hasInsufficientScopeSignal(
  message: string,
  details: readonly GoogleErrorDetail[],
): boolean {
  if (/insufficient authentication scopes/i.test(message)) {
    return true;
  }
  return details.some(
    (detail) =>
      detail.metadata != null &&
      Object.prototype.hasOwnProperty.call(detail.metadata, "scope"),
  );
}

/**
 * Clasifica errores de la API de Google Sheets sin enmascararlos:
 * - Faltas de scope OAuth → 401 TOKEN_MISSING_SCOPE (problema del token)
 * - Sin acceso al documento / permisos de config → 502 SHEETS_* (infra/config)
 * - Nunca se convierten en errores de autenticación de nuestra API.
 */
export function classifySheetsError(
  httpStatus: number,
  body: GoogleErrorBody | null,
  fallbackMessage: string,
): SheetsError {
  const googleError = body?.error;
  const message = googleError?.message || fallbackMessage;
  const googleStatus = googleError?.status || "";
  const details = googleError?.details ?? [];

  if (httpStatus === 401 || googleStatus === "UNAUTHENTICATED") {
    return new SheetsError(
      "TOKEN_INVALID",
      "Token de Google inválido o expirado",
      401,
    );
  }

  if (httpStatus === 403 || googleStatus === "PERMISSION_DENIED") {
    if (hasInsufficientScopeSignal(message, details)) {
      return new SheetsError(
        "TOKEN_MISSING_SCOPE",
        "El token de Google no tiene los scopes necesarios para Sheets",
        401,
      );
    }

    return new SheetsError(
      "SHEETS_ACCESS_DENIED",
      "Sin acceso a la hoja de cálculo (verificar compartir o ID)",
      502,
    );
  }

  if (httpStatus === 404 || googleStatus === "NOT_FOUND") {
    return new SheetsError(
      "SHEETS_NOT_FOUND",
      "Hoja de cálculo no encontrada o ID incorrecto",
      502,
    );
  }

  if (httpStatus === 400 || googleStatus === "INVALID_ARGUMENT") {
    return new SheetsError(
      "SHEETS_BAD_REQUEST",
      "Solicitud inválida hacia Google Sheets (configuración del proyecto)",
      502,
    );
  }

  if (httpStatus === 429 || httpStatus >= 500) {
    return new SheetsError(
      "SHEETS_UNAVAILABLE",
      "Google Sheets no disponible temporalmente",
      502,
    );
  }

  return new SheetsError(
    "SHEETS_ERROR",
    "Error al leer Google Sheets",
    502,
  );
}

/**
 * Lee un rango completo de una hoja con el token del usuario.
 * Usa valueRenderOption=UNFORMATTED_VALUE (misma convención que el cliente).
 * Timeout de red → SHEETS_UNAVAILABLE (nunca se clasifica como auth).
 */
export async function readSheetValues(
  accessToken: string,
  spreadsheetId: string,
  range: string,
  timeoutMs?: number,
): Promise<SheetCellValue[][]> {
  const base = "https://sheets.googleapis.com/v4/spreadsheets";
  const url =
    `${base}/${encodeURIComponent(spreadsheetId)}/values/` +
    `${encodeURIComponent(range)}` +
    `?valueRenderOption=UNFORMATTED_VALUE&majorDimension=ROWS`;

  const effectiveTimeout = Math.max(
    1,
    Math.floor(timeoutMs ?? DEFAULT_SHEETS_TIMEOUT_MS),
  );

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(effectiveTimeout),
    });
  } catch (error) {
    if (isAbortLike(error)) {
      throw new SheetsError(
        "SHEETS_UNAVAILABLE",
        "Timeout al consultar Google Sheets",
        502,
      );
    }
    throw new SheetsError(
      "SHEETS_UNAVAILABLE",
      "No se pudo contactar a Google Sheets",
      502,
    );
  }

  const body = (await response.json().catch(() => null)) as
    | GoogleErrorBody
    | { values?: SheetCellValue[][] }
    | null;

  if (!response.ok) {
    throw classifySheetsError(
      response.status,
      body as GoogleErrorBody,
      `Google Sheets error HTTP ${response.status}`,
    );
  }

  const values = (body as { values?: SheetCellValue[][] } | null)?.values;
  return Array.isArray(values) ? values : [];
}
