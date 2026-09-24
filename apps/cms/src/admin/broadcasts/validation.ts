import {
  BROADCAST_BODY_MAX,
  BROADCAST_SUBJECT_MAX,
  broadcastPlaceholders,
  findUnknownPlaceholders,
} from "@iaeste/validators/broadcast";

import { formatNumber } from "../labels";

export interface BroadcastContent {
  subject: string;
  body: string;
}

export type ContentErrors = Partial<Record<keyof BroadcastContent, string>>;

/** "{{name}}, {{city}}, {{university}}", for hints. */
export const placeholderList = broadcastPlaceholders
  .map((name) => `{{${name}}}`)
  .join(", ");

function check(label: string, value: string, max: number): string | undefined {
  const text = value.trim();
  if (!text) return `Escribe ${label}.`;
  if (text.length > max) {
    return `Es demasiado largo: ${formatNumber(text.length)} caracteres de ${formatNumber(max)} como máximo.`;
  }
  const unknown = findUnknownPlaceholders(text);
  if (unknown.length) {
    const names = unknown.map((name) => `{{${name}}}`).join(", ");
    return `${names} no existe. Puedes usar ${placeholderList}.`;
  }
  return undefined;
}

/**
 * The API's draft rules (`@iaeste/validators/broadcast`) with Spanish
 * messages, checked before saving so the editor sees which field to fix.
 * The API validates again; this is only for the messages.
 */
export function validateContent(content: BroadcastContent): ContentErrors {
  const errors: ContentErrors = {};
  const subject = check("el asunto", content.subject, BROADCAST_SUBJECT_MAX);
  const body = check("el mensaje", content.body, BROADCAST_BODY_MAX);
  if (subject) errors.subject = subject;
  if (body) errors.body = body;
  return errors;
}
