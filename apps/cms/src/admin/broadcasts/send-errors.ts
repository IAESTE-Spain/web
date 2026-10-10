import type { BroadcastRecord } from "@iaeste/validators/broadcast";

import type { ActionError } from "../api/result";
import { describeFailure } from "../api/result";
import { people } from "../labels";

export type SendError = ActionError & {
  /** The audience size now, when it changed since it was confirmed. */
  actual?: number;
  /** The broadcast as the API left it, when it says. */
  broadcast?: BroadcastRecord;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function broadcastIn(
  body: Record<string, unknown>,
): BroadcastRecord | undefined {
  const { broadcast } = body;
  return isRecord(broadcast) && typeof broadcast.id === "string"
    ? (broadcast as unknown as BroadcastRecord)
    : undefined;
}

/**
 * Maps a refused or failed send to what the editor should know and do.
 * Each of these is safe to retry: the API never sends twice to one person.
 */
export function describeSendFailure(status: number, body: unknown): SendError {
  if (!isRecord(body)) return describeFailure(status, body);
  const broadcast = broadcastIn(body);

  switch (body.error) {
    case "unsupported_draft": {
      const filters = strings(body.filters);
      const placeholders = strings(body.placeholders).map(
        (name) => `{{${name}}}`,
      );
      const problems = [
        ...(filters.length
          ? [
              `filtros de destinatarios que ya no existen (${filters.join(", ")})`,
            ]
          : []),
        ...(placeholders.length
          ? [`marcadores que no existen (${placeholders.join(", ")})`]
          : []),
      ];
      return {
        code: "unsupported_draft",
        message: `Este borrador se guardó con ${problems.join(" y ") || "datos que ya no valen"}. No se ha enviado nada. Revisa los destinatarios y el texto, guarda el borrador y vuelve a enviarlo.`,
      };
    }
    case "recipient_count_changed": {
      const actual = typeof body.actual === "number" ? body.actual : undefined;
      const expected =
        typeof body.expected === "number" ? body.expected : undefined;
      return {
        code: "recipient_count_changed",
        message:
          actual !== undefined && expected !== undefined
            ? `El público ha cambiado desde que lo contaste: ahora son ${people(actual)}, no ${people(expected)}. No se ha enviado nada. Revisa el número y confirma de nuevo.`
            : "El público ha cambiado desde que lo contaste. No se ha enviado nada. Revisa el número y confirma de nuevo.",
        ...(actual === undefined ? {} : { actual }),
      };
    }
    case "already_sent":
      return {
        code: "already_sent",
        message: "Este envío ya se había enviado. No se ha vuelto a mandar.",
        ...(broadcast ? { broadcast } : {}),
      };
    case "send_in_progress":
      return {
        code: "send_in_progress",
        message:
          "Este envío se está mandando ahora mismo desde otra sesión. Espera un momento y recarga la página.",
        ...(broadcast ? { broadcast } : {}),
      };
    case "send_failed": {
      const detail = typeof body.detail === "string" ? body.detail : "";
      return {
        code: "send_failed",
        message: `El envío se ha detenido por un error${detail ? ` (${detail})` : ""}. Quien ya lo ha recibido no lo recibirá otra vez: puedes reanudarlo para mandar el resto.`,
        ...(broadcast ? { broadcast } : {}),
      };
    }
    default:
      return describeFailure(status, body);
  }
}
