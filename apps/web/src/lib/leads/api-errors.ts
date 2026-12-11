import type { LeadFormMessageKey } from "@iaeste/validators/lead";

import type {
  FieldErrors,
  LeadField,
  LeadFormState,
  LeadFormValues,
} from "./form";
import { isLeadField } from "./form";

/** Messages for problems the API reports, beyond the schema's own. */
export type LeadApiMessageKey =
  "rateLimited" | "emailFailed" | "unavailable" | "invalid";

export type LeadErrorTranslator = (
  key: LeadFormMessageKey | LeadApiMessageKey,
  values?: Record<string, number>,
) => string;

/** What came back from `POST /v1/leads`, or that nothing did. */
export type LeadApiOutcome =
  { kind: "response"; status: number; body: unknown } | { kind: "unreachable" };

/**
 * The message shown for a field the API rejected. The API validates with the
 * same schema but answers in its default language, so the site shows its own
 * localised message for the field instead of the API's text.
 */
const fieldMessage: Partial<Record<LeadField, LeadFormMessageKey>> = {
  name: "nameRequired",
  email: "emailInvalid",
  university: "universityRequired",
  phone: "phoneInvalid",
  organisation: "organisationRequired",
  message: "messageRequired",
  interest: "interestInvalid",
};

interface Issue {
  path: string[];
}

function issuesOf(body: unknown): Issue[] {
  if (typeof body !== "object" || body === null) return [];
  const issues = (body as { issues?: unknown }).issues;
  if (!Array.isArray(issues)) return [];
  return issues.filter(
    (issue): issue is Issue =>
      typeof issue === "object" &&
      issue !== null &&
      Array.isArray((issue as Issue).path),
  );
}

function retryMinutes(body: unknown): number {
  const seconds =
    typeof body === "object" && body !== null
      ? (body as { retryAfterSeconds?: unknown }).retryAfterSeconds
      : undefined;
  return typeof seconds === "number" && seconds > 0
    ? Math.ceil(seconds / 60)
    : 15;
}

/** Maps the API's answer to what the form shows. */
export function leadStateFromApi(
  outcome: LeadApiOutcome,
  {
    email,
    newsletter,
    values,
    t,
  }: {
    email: string;
    newsletter: boolean;
    values: LeadFormValues;
    t: LeadErrorTranslator;
  },
): LeadFormState {
  const failure = (fieldErrors: FieldErrors, formError?: string) =>
    ({ status: "error", fieldErrors, formError, values }) as const;

  if (outcome.kind === "unreachable") return failure({}, t("unavailable"));

  const { status, body } = outcome;
  if (status >= 200 && status < 300) {
    return { status: "success", email, newsletter };
  }

  if (status === 400) {
    const fieldErrors: FieldErrors = {};
    for (const { path } of issuesOf(body)) {
      const [field] = path;
      if (!isLeadField(field)) continue;
      const key = fieldMessage[field];
      if (key) fieldErrors[field] ??= t(key);
    }
    return Object.keys(fieldErrors).length > 0
      ? failure(fieldErrors)
      : failure({}, t("invalid"));
  }

  if (status === 429) {
    return failure({}, t("rateLimited", { minutes: retryMinutes(body) }));
  }

  // The API stored the lead but could not deliver the opt-in: most often a
  // mistyped or unreachable address.
  if (status === 502) return failure({ email: t("emailFailed") });

  return failure({}, t("unavailable"));
}
