import { z } from "zod";

import type { LeadFormMessageKey, LeadFormTranslator } from "./lead-options";
import type { CountryCode } from "./phone";
import { organisationInterests, studentInterests } from "./lead-options";
import { localeSchema } from "./locale-schema";
import { internationalPhone, isPhoneCountry } from "./phone";

export * from "./lead-options";

const englishMessages: Record<LeadFormMessageKey, string> = {
  nameRequired: "Enter your name.",
  emailInvalid: "Enter a valid email address.",
  universityRequired: "Choose or enter your university.",
  phoneInvalid: "Enter a phone number that exists in the chosen country.",
  organisationRequired: "Enter your company or university.",
  messageRequired: "Write a message.",
  privacyRequired: "Accept the privacy policy.",
  interestInvalid: "Choose what you are interested in.",
  tooLong: "This answer is too long.",
};

interface PhoneFields {
  phone?: string;
  phoneCountry?: CountryCode;
}

const defaultTranslator: LeadFormTranslator = (key) => englishMessages[key];

/**
 * The lead capture forms, used by the web forms for instant feedback and by
 * the API as the actual boundary. `interest` decides the rest of the shape:
 * a student gives a university, anyone else has to write a message.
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

  const common = {
    name: text(120, "nameRequired"),
    email: z
      .string({ error: t("emailInvalid") })
      .trim()
      .toLowerCase()
      .max(254, { error: t("tooLong") })
      .pipe(z.email({ error: t("emailInvalid") })),
    locale: localeSchema,
    utmSource: optionalText(200),
    utmMedium: optionalText(200),
    utmCampaign: optionalText(200),
    /**
     * The form's newsletter box. Ticked, the person still has to confirm
     * their address from the opt-in email before any newsletter is sent.
     */
    newsletter: z.boolean().default(false),
    /** The box that accepts the privacy policy. */
    privacy: z.literal(true, { error: t("privacyRequired") }),
    /**
     * Honeypot. Hidden from people, so a value means a bot. It is accepted
     * here on purpose: the API drops the submission quietly instead of
     * telling the bot what went wrong.
     */
    website: z.string().max(500).optional(),
  };
  const message = text(4000, "messageRequired");

  /**
   * A form that also asks for a phone, optional, and the country it is
   * dialled from. The number has to exist in that country, or carry its own
   * `+` prefix, and comes out in international form without the country.
   * Wrap any form in it to ask for a phone there too.
   */
  const withPhone = <Shape extends z.ZodRawShape>(shape: Shape) =>
    z
      .object({
        ...shape,
        phone: optionalText(40),
        /** ISO code; an unknown one is ignored rather than failing the form. */
        phoneCountry: z
          .custom<CountryCode>(isPhoneCountry)
          .optional()
          .catch(undefined),
      })
      .refine(
        (form) => {
          const { phone, phoneCountry } = form as PhoneFields;
          return (
            typeof phone !== "string" ||
            internationalPhone(phone, phoneCountry) !== undefined
          );
        },
        {
          error: t("phoneInvalid"),
          path: ["phone"],
          // Checked even while other fields are wrong, so every error shows
          // at once.
          when: ({ value }) =>
            typeof value === "object" &&
            value !== null &&
            "phone" in value &&
            typeof value.phone === "string",
        },
      )
      .transform((form) => {
        // The shape above has both fields; TypeScript cannot see them
        // through the generic `Shape`.
        const { phoneCountry, ...rest } = form as typeof form & PhoneFields;
        return typeof rest.phone === "string"
          ? { ...rest, phone: internationalPhone(rest.phone, phoneCountry) }
          : rest;
      });

  return z.discriminatedUnion(
    "interest",
    [
      withPhone({
        ...common,
        interest: z.enum(studentInterests),
        university: text(200, "universityRequired"),
        degree: optionalText(200),
        message: optionalText(4000),
      }),
      z.object({
        ...common,
        interest: z.enum(organisationInterests),
        organisation: text(200, "organisationRequired"),
        message,
        /**
         * Slug of the local committee whose site the form is on. The API
         * sends the lead to that committee when it exists, otherwise to the
         * national inbox.
         */
        committee: optionalText(60),
      }),
      z.object({
        ...common,
        interest: z.literal("contact"),
        organisation: optionalText(200),
        message,
      }),
    ],
    { error: t("interestInvalid") },
  );
}

export const leadFormSchema = createLeadFormSchema();

/** What the form sends. */
export type LeadFormInput = z.input<typeof leadFormSchema>;
/** What the API works with after parsing. */
export type LeadForm = z.output<typeof leadFormSchema>;
