import { v2 as cloudinary } from "cloudinary";

export type CloudinaryDeleteStatus =
  | "deleted"
  | "already_absent"
  | "cloudinary_error"
  | "not_processed"
  | "timeout";

export type CloudinaryDeleteOutcome = {
  status: CloudinaryDeleteStatus;
  error?: string;
};

const PER_DESTROY_TIMEOUT_MS = 2500;
const MIN_DESTROY_START_MS = 300;

let configured = false;

function ensureCloudinaryConfigured(): void {
  if (configured) return;

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Configuración de Cloudinary incompleta en el servidor (CLOUDINARY_*)",
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
  configured = true;
}

function isNotFoundResult(result: unknown): boolean {
  if (result && typeof result === "object" && "result" in result) {
    const value = (result as { result?: unknown }).result;
    if (value === "not found" || value === "not_found") return true;
  }
  return false;
}

function isNotFoundCloudinaryError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { http_code?: number; message?: string };
  if (err.http_code === 404) return true;
  // Cloudinary devuelve exactamente "Not found" cuando el recurso no existe.
  const message = (err.message ?? "").trim();
  return message === "Not found" || message === "not found";
}

class OperationTimeoutError extends Error {
  constructor() {
    super("Cloudinary destroy timeout");
    this.name = "OperationTimeoutError";
  }
}

/**
 * Compite una promesa con un timer. No cancela la operación subyacente:
 * si gana el timer, la petición original puede seguir en vuelo (estado desconocido).
 */
async function raceWithTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new OperationTimeoutError()), timeoutMs);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * Elimina un asset en Cloudinary con timeout efectivo.
 * - SDK: option `timeout` → socket timeout real (execute_request.js).
 * - Promise.race: corte de espera para no bloquear el lote.
 * - timeout ≠ éxito ni fallo definitivo → status "timeout" (estado desconocido).
 * Solo "ok" → deleted; solo not-found (404 / "Not found") → already_absent.
 */
export async function destroyCloudinaryAsset(
  publicId: string,
  timeoutMs: number = PER_DESTROY_TIMEOUT_MS,
): Promise<CloudinaryDeleteOutcome> {
  try {
    ensureCloudinaryConfigured();
  } catch (error) {
    return {
      status: "cloudinary_error",
      error:
        error instanceof Error ? error.message : "Configuración inválida",
    };
  }

  const effectiveTimeout = Math.max(1, Math.floor(timeoutMs));
  let destroyPromise: Promise<unknown>;
  try {
    // `timeout` no está en los types pero sí en execute_request (socket timeout).
    destroyPromise = cloudinary.uploader.destroy(publicId, {
      invalidate: true,
      resource_type: "image",
      timeout: effectiveTimeout,
    } as unknown as Parameters<typeof cloudinary.uploader.destroy>[1]);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error desconocido de Cloudinary";
    return { status: "cloudinary_error", error: message };
  }

  // Si race gana por timeout, la promesa puede rechazar luego; evitar unhandled.
  destroyPromise.catch(() => {});

  let result: unknown;
  try {
    result = await raceWithTimeout(destroyPromise, effectiveTimeout);
  } catch (error) {
    if (error instanceof OperationTimeoutError) {
      return {
        status: "timeout",
        error:
          "Operación interrumpida por timeout; estado desconocido (no reintentar en paralelo)",
      };
    }
    if (isNotFoundCloudinaryError(error)) {
      return { status: "already_absent" };
    }
    const message =
      error instanceof Error ? error.message : "Error desconocido de Cloudinary";
    return { status: "cloudinary_error", error: message };
  }

  if (result && typeof result === "object" && "result" in result) {
    const value = (result as { result?: unknown }).result;
    if (value === "ok") {
      return { status: "deleted" };
    }
    if (isNotFoundResult(result)) {
      return { status: "already_absent" };
    }
    return {
      status: "cloudinary_error",
      error: `Respuesta inesperada de Cloudinary: ${String(value)}`,
    };
  }

  return {
    status: "cloudinary_error",
    error: "Respuesta inválida de Cloudinary",
  };
}

/**
 * Eliminación secuencial (concurrencia 1) con presupuesto global de tiempo.
 * - deadlineAt debe incluir el margen para construir/devolver la respuesta
 *   (deadline operacional, no solo el tiempo de destroys).
 * - Si un destroy queda en timeout, NO se inician más: la anterior puede
 *   seguir ejecutándose. El resto → not_processed.
 * - Las no iniciadas por deadline → not_processed.
 * Un fallo definitivo individual (cloudinary_error) no interrumpe el resto.
 */
export async function destroyManySequential(
  publicIds: readonly string[],
  deadlineAt: number,
): Promise<Map<string, CloudinaryDeleteOutcome>> {
  const outcomes = new Map<string, CloudinaryDeleteOutcome>();

  for (const publicId of publicIds) {
    const remaining = deadlineAt - Date.now();
    if (remaining < MIN_DESTROY_START_MS) {
      outcomes.set(publicId, {
        status: "not_processed",
        error: "Presupuesto de tiempo agotado",
      });
      continue;
    }

    const timeoutMs = Math.min(PER_DESTROY_TIMEOUT_MS, remaining);
    const outcome = await destroyCloudinaryAsset(publicId, timeoutMs);
    outcomes.set(publicId, outcome);

    if (outcome.status === "timeout") {
      // No iniciar otra eliminación mientras la anterior pueda seguir en vuelo.
      break;
    }
  }

  for (const publicId of publicIds) {
    if (!outcomes.has(publicId)) {
      outcomes.set(publicId, {
        status: "not_processed",
        error: "No procesada: anterior interrumpida o presupuesto agotado",
      });
    }
  }

  return outcomes;
}
