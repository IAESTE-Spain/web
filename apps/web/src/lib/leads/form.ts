import type { LeadFormInput } from "@iaeste/validators/lead";
import type { Locale } from "@iaeste/validators/locale";
import { OTHER_CITY } from "@iaeste/validators/lead-options";

import type { Utm } from "./utm";
import { normalize } from "../text";

/** The fields a person fills in, in the order the form shows them. */
export const leadFields = [
  "name",
  "email",
  "city",
  "cityOther",
  "university",
  "degree",
  "studyYear",
  "interest",
  "consent",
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
  | { status: "success"; email: string };

export const initialLeadFormState: LeadFormState = { status: "idle" };

function text(formData: FormData, name: string): string | undefined {
  const value = formData.get(name);
  return typeof value === "string" ? value : undefined;
}

/**
 * Turns a submitted form into the shape `createLeadFormSchema` parses.
 * Optional fields left empty are dropped, so they validate as absent rather
 * than as empty strings.
 */
export function leadInputFromFormData(
  formData: FormData,
  { locale, utm }: { locale: Locale; utm: Utm },
): Record<keyof LeadFormInput, unknown> {
  const optional = (name: string) => {
    const value = text(formData, name)?.trim();
    return value === "" ? undefined : value;
  };
  const city = text(formData, "city") ?? "";
  return {
    name: text(formData, "name") ?? "",
    email: text(formData, "email") ?? "",
    city,
    cityOther: city === OTHER_CITY ? optional("cityOther") : undefined,
    university: text(formData, "university") ?? "",
    degree: text(formData, "degree") ?? "",
    studyYear: text(formData, "studyYear") ?? "",
    interest: text(formData, "interest") ?? "",
    locale,
    utmSource: utm.utmSource,
    utmMedium: utm.utmMedium,
    utmCampaign: utm.utmCampaign,
    consent: formData.get("consent") === "on",
    website: optional("website"),
  };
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

/**
 * Pre-selects a city: a committee city when the name matches one, otherwise
 * "other" with the name typed in.
 */
export function cityPrefill(
  name: string | undefined,
  committeeCities: readonly string[],
): { city: string; cityOther: string } | null {
  const wanted = name?.trim();
  if (!wanted) return null;
  const match = committeeCities.find(
    (city) => normalize(city) === normalize(wanted),
  );
  return match
    ? { city: match, cityOther: "" }
    : { city: OTHER_CITY, cityOther: wanted.slice(0, 120) };
}
