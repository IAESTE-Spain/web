import { z } from "zod";

import type { LeadFormMessageKey, LeadFormTranslator } from "./lead-options";
import { leadInterests, studyYears } from "./lead-options";
import { localeSchema } from "./locale-schema";

export * from "./lead-options";

const englishMessages: Record<LeadFormMessageKey, string> = {
  nameRequired: "Enter your name.",
  emailInvalid: "Enter a valid email address.",
  universityRequired: "Choose or enter your university.",
  degreeRequired: "Enter your degree.",
  studyYearInvalid: "Choose your year of study.",
  interestInvalid: "Choose what you are interested in.",
  tooLong: "This answer is too long.",
};

const defaultTranslator: LeadFormTranslator = (key) => englishMessages[key];

/**
 * The lead capture form. One shape, used by the web form for instant feedback
 * and by the API as the actual boundary.
 *
 * Pass a translator to get localised messages; the shape never changes.
 * Consent timestamp and IP are recorded by the API, not sent by the client.
 * `university` is the name as the person chose or typed it; the API matches
 * it to a local committee.
 */
export function createLeadFormSchema(
  t: LeadFormTranslator = defaultTranslator,
) {
  const text = (max: number, requiredKey: LeadFormMessageKey) =>
    z
      .string({ error: t(requiredKey) })
      .trim()
      .min(1, { error: t(requiredKey) })
      .max(max, { error: t("tooLong") });

  const optionalText = (max: number) =>
    z
      .string()
      .trim()
      .max(max, { error: t("tooLong") })
      .optional();

  return z.object({
    name: text(120, "nameRequired"),
    email: z
      .string({ error: t("emailInvalid") })
      .trim()
      .toLowerCase()
      .max(254, { error: t("tooLong") })
      .pipe(z.email({ error: t("emailInvalid") })),
    university: text(200, "universityRequired"),
    degree: text(200, "degreeRequired"),
    studyYear: z.enum(studyYears, { error: t("studyYearInvalid") }),
    interest: z.enum(leadInterests, { error: t("interestInvalid") }),
    locale: localeSchema,
    utmSource: optionalText(200),
    utmMedium: optionalText(200),
    utmCampaign: optionalText(200),
    /**
     * The form's "I don't want the newsletter" box. Unticked, the person
     * still has to confirm their address from the opt-in email before any
     * newsletter is sent.
     */
    newsletterOptOut: z.boolean().default(false),
    /**
     * Honeypot. Hidden from people, so a value means a bot. It is accepted
     * here on purpose: the API drops the submission quietly instead of
     * telling the bot what went wrong.
     */
    website: z.string().max(500).optional(),
  });
}

export const leadFormSchema = createLeadFormSchema();

/** What the form sends. */
export type LeadFormInput = z.input<typeof leadFormSchema>;
/** What the API works with after parsing. */
export type LeadForm = z.output<typeof leadFormSchema>;
