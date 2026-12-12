/**
 * The lead form's options and message keys, without the schema. Kept free of
 * zod so the web form can render without shipping it; the schema is in
 * `./lead` and loads when the form is first used.
 */

/**
 * What a student wants. The form sends `join_committee`: joining one is how
 * a student goes abroad.
 */
export const studentInterests = ["go_abroad", "join_committee"] as const;

/** Who someone writes for when it is an organisation. */
export const organisationInterests = ["company", "university"] as const;

/**
 * What the person wants from IAESTE, `contact` being anything else. Drives
 * segmentation and follow-up.
 */
export const leadInterests = [
  ...studentInterests,
  ...organisationInterests,
  "contact",
] as const;
export type LeadInterest = (typeof leadInterests)[number];

/**
 * Year of study, on leads that gave one; the form does not ask for it.
 * `graduated` covers recent graduates still eligible.
 */
export const studyYears = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "master",
  "phd",
  "graduated",
] as const;
export type StudyYear = (typeof studyYears)[number];

export type LeadFormMessageKey =
  | "nameRequired"
  | "emailInvalid"
  | "universityRequired"
  | "phoneInvalid"
  | "organisationRequired"
  | "messageRequired"
  | "privacyRequired"
  | "interestInvalid"
  | "tooLong";

/** Returns the localised message for a key. Bind it to a locale first. */
export type LeadFormTranslator = (key: LeadFormMessageKey) => string;

/**
 * Country a phone number is read from when none was picked: most people
 * who write to IAESTE Spain have a Spanish number.
 */
export const defaultPhoneCountry = "ES";
