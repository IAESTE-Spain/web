/**
 * What server actions and admin views get back from the API layer: the data,
 * or an error with a message an editor can act on. Every failure the API
 * documents has a code here, so the UI never shows a raw status code or
 * a stack trace.
 */

export type ErrorCode =
  | "unauthenticated"
  | "forbidden"
  | "unreachable"
  | "api_unauthorized"
  | "not_found"
  | "invalid_request"
  | "not_draft"
  | "unsupported_draft"
  | "recipient_count_changed"
  | "already_sent"
  | "send_in_progress"
  | "send_failed"
  | "email_failed"
  | "unexpected";

export interface ActionError {
  code: ErrorCode;
  /** Spanish, for the editor. */
  message: string;
}

export type Result<T, E extends ActionError = ActionError> =
  { ok: true; data: T } | { ok: false; error: E };

export const ok = <T>(data: T): { ok: true; data: T } => ({ ok: true, data });

export const fail = <E extends ActionError>(
  error: E,
): { ok: false; error: E } => ({ ok: false, error });

export const messages = {
  unauthenticated: "Tu sesión ha caducado. Vuelve a iniciar sesión.",
  forbidden: "Tu usuario no tiene permiso para hacer esto.",
  unreachable:
    "No se puede conectar con la API de contactos. Comprueba que está en marcha y que API_INTERNAL_URL apunta a ella.",
  api_unauthorized:
    "La API ha rechazado la clave del CMS. Revisa que API_ADMIN_TOKEN sea igual en el CMS y en la API.",
  not_found: "No existe o se ha borrado.",
  not_draft: "Este envío ya no es un borrador y no se puede cambiar.",
  unexpected:
    "La API ha respondido con un error inesperado. Inténtalo de nuevo.",
} as const satisfies Partial<Record<ErrorCode, string>>;

interface Issue {
  path?: unknown;
  message?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Reads a response body as JSON, or `null` if it is empty or not JSON. */
export async function readJson(response: {
  text(): Promise<string>;
}): Promise<unknown> {
  try {
    const text = await response.text();
    return text ? (JSON.parse(text) as unknown) : null;
  } catch {
    return null;
  }
}

function describeIssues(issues: unknown): string {
  if (!Array.isArray(issues) || issues.length === 0) return "";
  return (issues as Issue[])
    .map((issue) => {
      const path = Array.isArray(issue.path) ? issue.path.join(".") : "";
      const message =
        typeof issue.message === "string" ? issue.message : "no es válido";
      return path ? `${path}: ${message}` : message;
    })
    .join("; ");
}

/**
 * Maps an API error response to an editor-facing error. Endpoint-specific
 * conflicts (a changed audience, a broadcast already sent) are handled by the
 * caller first; this covers what every endpoint can answer.
 */
export function describeFailure(status: number, body: unknown): ActionError {
  const error = isRecord(body) ? body.error : undefined;

  if (status === 401 || error === "unauthorized") {
    return { code: "api_unauthorized", message: messages.api_unauthorized };
  }
  if (status === 404 || error === "not_found") {
    return { code: "not_found", message: messages.not_found };
  }
  if (error === "not_draft") {
    return { code: "not_draft", message: messages.not_draft };
  }
  if (status === 400 || error === "invalid_request") {
    const detail = isRecord(body) ? describeIssues(body.issues) : "";
    return {
      code: "invalid_request",
      message: detail
        ? `Revisa los datos: ${detail}.`
        : "La API ha rechazado los datos enviados.",
    };
  }
  if (error === "email_failed") {
    const detail =
      isRecord(body) && typeof body.detail === "string" ? body.detail : "";
    return {
      code: "email_failed",
      message: detail
        ? `El proveedor de correo ha rechazado el mensaje: ${detail}`
        : "El proveedor de correo ha rechazado el mensaje.",
    };
  }
  return { code: "unexpected", message: messages.unexpected };
}

/** The error for a request that never got an answer. */
export function unreachable(): ActionError {
  return { code: "unreachable", message: messages.unreachable };
}

/**
 * Runs one API call. A network failure (the API is down, DNS fails, the
 * connection is refused) becomes an `unreachable` result instead of an
 * exception, so a view can render a helpful message rather than crash.
 */
export async function reach<R>(call: () => Promise<R>): Promise<Result<R>> {
  try {
    return ok(await call());
  } catch {
    return fail(unreachable());
  }
}

/** Reads a failed response and maps it with `describeFailure`. */
export async function failureFrom(response: {
  status: number;
  text(): Promise<string>;
}): Promise<{ ok: false; error: ActionError }> {
  return fail(describeFailure(response.status, await readJson(response)));
}
