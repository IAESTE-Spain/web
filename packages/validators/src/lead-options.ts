/**
 * The lead form's options and message keys, without the schema. Kept free of
 * zod so the web form can render without shipping it; the schema is in
 * `./lead` and loads when the form is first used.
 */

/** What the person wants from IAESTE. Drives segmentation and follow-up. */
export const leadInterests = [
  "go_abroad",
  "join_committee",
  "company",
] as const;
export type LeadInterest = (typeof leadInterests)[number];

/** Year of study. `graduated` covers recent graduates still eligible. */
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

/**
 * Value of `city` when the person's city has no local committee. The city
 * name then goes in `cityOther`, which feeds the expansion report.
 */
export const OTHER_CITY = "other";

export const leadFormMessageKeys = [
  "nameRequired",
  "emailInvalid",
  "cityRequired",
  "cityOtherRequired",
  "universityRequired",
  "degreeRequired",
  "studyYearInvalid",
  "interestInvalid",
  "consentRequired",
  "tooLong",
] as const;
export type LeadFormMessageKey = (typeof leadFormMessageKeys)[number];

/** Returns the localised message for a key. Bind it to a locale first. */
export type LeadFormTranslator = (key: LeadFormMessageKey) => string;
