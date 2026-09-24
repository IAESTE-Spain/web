import type { LeadForm, LeadFormTranslator } from "@iaeste/validators/lead";
import { createLeadFormSchema } from "@iaeste/validators/lead";

import type { FieldErrors } from "./form";
import { isLeadField } from "./form";

export type LeadValidation =
  { ok: true; data: LeadForm } | { ok: false; fieldErrors: FieldErrors };

/**
 * Runs the shared lead schema with localised messages and keeps the first
 * message per field. The browser calls this before submitting; the server
 * action calls it again, and the API validates once more.
 */
export function validateLead(
  input: unknown,
  t: LeadFormTranslator,
): LeadValidation {
  const result = createLeadFormSchema(t).safeParse(input);
  if (result.success) return { ok: true, data: result.data };

  const fieldErrors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const [field] = issue.path;
    if (isLeadField(field)) fieldErrors[field] ??= issue.message;
  }
  return { ok: false, fieldErrors };
}
