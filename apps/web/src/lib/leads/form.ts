import type { Locale } from "@iaeste/validators/locale";
import { studentInterests } from "@iaeste/validators/lead-options";

import type { Utm } from "./utm";
import { normalize } from "../text";
import { utmFromFormData } from "./utm";

/**
 * Value of the university select for a university with no committee. Its
 * name then goes in `universityOther`.
 */
export const OTHER_UNIVERSITY = "other";

/**
 * The fields of every lead form, in the order a form shows them.
 * `universityOther` exists only on the form: it becomes `university`.
 */
export const leadFields = [
  "name",
  "email",
  "university",
  "universityOther",
  "degree",
  "phoneCountry",
  "phone",
  "interest",
  "organisation",
  "message",
  "newsletter",
  "privacy",
] as const;
export type LeadField = (typeof leadFields)[number];

export function isLeadField(value: unknown): value is LeadField {
  return leadFields.includes(value as LeadField);
}

export type FieldErrors = Partial<Record<LeadField, string>>;

/** What the form shows again after a round trip, e.g. without JavaScript. */
export type LeadFormValues = Partial<Record<LeadField, string>>;

export type LeadFormState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors: FieldErrors;
      /** A problem with the whole submission rather than one field. */
      formError?: string;
      values: LeadFormValues;
    }
  | {
      status: "success";
      email: string;
      /** True when an email to confirm the newsletter is on its way. */
      newsletter: boolean;
    };

export const initialLeadFormState: LeadFormState = { status: "idle" };

function text(formData: FormData, name: string): string | undefined {
  const value = formData.get(name);
  return typeof value === "string" ? value : undefined;
}

/**
 * Turns a submitted form into the shape `createLeadFormSchema` parses.
 * Optional fields left empty are dropped, so they validate as absent rather
 * than as empty strings. Without `utm`, the UTMs come from the form's hidden
 * fields.
 */
export function leadInputFromFormData(
  formData: FormData,
  { locale, utm = utmFromFormData(formData) }: { locale: Locale; utm?: Utm },
): Record<string, unknown> {
  const optional = (name: string) => {
    const value = text(formData, name)?.trim();
    return value === "" ? undefined : value;
  };
  const university = text(formData, "university") ?? "";
  return {
    name: text(formData, "name") ?? "",
    email: text(formData, "email") ?? "",
    university:
      university === OTHER_UNIVERSITY
        ? (text(formData, "universityOther") ?? "")
        : university,
    degree: optional("degree"),
    phone: optional("phone"),
    phoneCountry: optional("phoneCountry"),
    organisation: optional("organisation"),
    message: optional("message"),
    committee: optional("committee"),
    interest: text(formData, "interest") ?? "",
    locale,
    utmSource: utm.utmSource,
    utmMedium: utm.utmMedium,
    utmCampaign: utm.utmCampaign,
    newsletter: formData.get("newsletter") === "on",
    privacy: formData.get("privacy") === "on",
    website: optional("website"),
  };
}

/**
 * Who a submission comes from, for analytics: a student whose university has
 * a committee (`member`) or not (`new-committee`), or the form's interest.
 */
export function leadAudience(interest: string, university: string): string {
  if (!studentInterests.some((option) => option === interest)) return interest;
  return university === OTHER_UNIVERSITY ? "new-committee" : "member";
}

/** The visible fields as submitted, to put back into the form. */
export function leadFormValues(formData: FormData): LeadFormValues {
  const values: LeadFormValues = {};
  for (const field of leadFields) {
    const value = text(formData, field);
    if (value !== undefined) values[field] = value;
  }
  return values;
}

/** The universities of the committees in one city, for an `<optgroup>`. */
export interface UniversityGroup {
  city: string;
  universities: string[];
}

/**
 * Committee universities grouped by the committee's city, cities and
 * universities in alphabetical order, each university once.
 */
export function groupUniversities(
  committees: readonly { city: string; universities: readonly string[] }[],
  locale: string,
): UniversityGroup[] {
  const byCity = new Map<string, Set<string>>();
  const seen = new Set<string>();
  for (const { city, universities } of committees) {
    const group = byCity.get(city) ?? new Set();
    for (const university of universities) {
      if (seen.has(university)) continue;
      seen.add(university);
      group.add(university);
    }
    byCity.set(city, group);
  }
  const sort = (a: string, b: string) => a.localeCompare(b, locale);
  return [...byCity]
    .filter(([, universities]) => universities.size > 0)
    .sort(([a], [b]) => sort(a, b))
    .map(([city, universities]) => ({
      city,
      universities: [...universities].sort(sort),
    }));
}

/**
 * Pre-selects a university: a listed one when the name matches it, otherwise
 * "other" with the name typed in.
 */
export function universityPrefill(
  name: string | undefined,
  listed: readonly string[],
): { university: string; universityOther: string } | null {
  const wanted = name?.trim();
  if (!wanted) return null;
  const match = listed.find(
    (university) => normalize(university) === normalize(wanted),
  );
  return match
    ? { university: match, universityOther: "" }
    : { university: OTHER_UNIVERSITY, universityOther: wanted.slice(0, 200) };
}
