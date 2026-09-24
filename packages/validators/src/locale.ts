import { z } from "zod";

/** Languages the site is published in. The first one is the default. */
export const locales = ["es", "en"] as const;
export const defaultLocale = "es" satisfies Locale;

export type Locale = (typeof locales)[number];

export const localeSchema = z.enum(locales);

export function isLocale(value: unknown): value is Locale {
  return localeSchema.safeParse(value).success;
}
