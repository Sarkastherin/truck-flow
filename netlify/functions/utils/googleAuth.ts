export type GoogleIdentity = {
  sub: string;
  email: string;
  emailVerified: boolean;
};

export class AuthError extends Error {
  readonly code: string;
  readonly statusCode: number;

  constructor(code: string, message: string, statusCode = 401) {
    super(message);
    this.name = "AuthError";
    this.code = code;
    this.statusCode = statusCode;
  }
}

const USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo";
const DEFAULT_GOOGLE_TIMEOUT_MS = 3000;

function isAbortLike(error: unknown): boolean {
  return (
    error instanceof DOMException &&
    (error.name === "TimeoutError" || error.name === "AbortError")
  );
}

/**
 * Valida el access_token contra el endpoint userinfo de Google (soportado
 * para producción). No se usa tokeninfo (Google lo reserva a depuración).
 * Red/timeout/5xx → GOOGLE_UNAVAILABLE (502); 400/401 → TOKEN_INVALID (401).
 */
export async function verifyGoogleIdentity(
  accessToken: string,
  timeoutMs?: number,
): Promise<GoogleIdentity> {
  const effectiveTimeout = Math.max(
    1,
    Math.floor(timeoutMs ?? DEFAULT_GOOGLE_TIMEOUT_MS),
  );

  let response: Response;
  try {
    response = await fetch(USERINFO_URL, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(effectiveTimeout),
    });
  } catch (error) {
    if (isAbortLike(error)) {
      throw new AuthError(
        "GOOGLE_UNAVAILABLE",
        "Google no respondió a tiempo al validar el token",
        502,
      );
    }
    throw new AuthError(
      "GOOGLE_UNAVAILABLE",
      "No se pudo contactar con Google para validar el token",
      502,
    );
  }

  if (!response.ok) {
    if (response.status === 429 || response.status >= 500) {
      throw new AuthError(
        "GOOGLE_UNAVAILABLE",
        "Google no disponible temporalmente",
        502,
      );
    }

    // 400/401: token inválido, expirado o revocado.
    if (response.status === 400 || response.status === 401) {
      throw new AuthError(
        "TOKEN_INVALID",
        "Token de Google inválido, expirado o revocado",
        401,
      );
    }

    if (response.status === 403) {
      const bodyText = await response.text().catch(() => "");
      if (/insufficient authentication scopes/i.test(bodyText)) {
        throw new AuthError(
          "TOKEN_MISSING_SCOPE",
          "El token de Google no tiene los scopes necesarios",
          401,
        );
      }
      throw new AuthError(
        "TOKEN_INVALID",
        "Token de Google rechazado por Google",
        401,
      );
    }

    throw new AuthError(
      "TOKEN_INVALID",
      "Token de Google inválido, expirado o revocado",
      401,
    );
  }

  let data: {
    sub?: string;
    email?: string;
    email_verified?: boolean | string;
  };
  try {
    data = await response.json();
  } catch {
    throw new AuthError(
      "TOKEN_INVALID",
      "Respuesta inválida de Google userinfo",
      401,
    );
  }

  const emailVerified =
    data.email_verified === true || data.email_verified === "true";

  if (!data.sub || !data.email || !emailVerified) {
    throw new AuthError(
      "TOKEN_INVALID",
      "Identidad de Google incompleta o email sin verificar",
      401,
    );
  }

  return {
    sub: data.sub,
    email: data.email,
    emailVerified: true,
  };
}

export function extractBearerToken(
  authorizationHeader: string | undefined,
): string | null {
  if (!authorizationHeader) return null;
  const match = /^Bearer\s+(.+)$/i.exec(authorizationHeader.trim());
  if (!match) return null;
  const token = match[1]?.trim();
  return token ? token : null;
}
