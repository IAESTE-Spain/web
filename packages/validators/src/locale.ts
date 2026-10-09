/**
 * The locale list. Kept free of zod: the web app's header and router import
 * it on every page, and zod would otherwise ship in every page's JavaScript.
 * The schema lives in `./locale-schema`.
 */

/** Languages the site is published in. The first one is the default. */
export const locales = ["es", "en", "ca"] as const;
export const defaultLocale = "es" satisfies Locale;

export type Locale = (typeof locales)[number];

export function isLocale(value: unknown): value is Locale {
  return (locales as readonly unknown[]).includes(value);
}
