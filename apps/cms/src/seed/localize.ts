import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, locales } from "@iaeste/validators/locale";

/** The languages written on top of the Spanish version. */
export const translations = locales.filter(
  (locale): locale is Exclude<Locale, typeof defaultLocale> =>
    locale !== defaultLocale,
);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Copies array row ids from the stored Spanish document onto a translation,
 * row by row. Payload keeps one set of rows for every language and matches
 * them by id, so writing the translated text without the ids would replace
 * the rows and drop the Spanish text. Rich text is left untouched.
 */
export function withRowIds(value: unknown, stored: unknown): unknown {
  if (Array.isArray(value)) {
    const rows: unknown[] = Array.isArray(stored) ? stored : [];
    return value.map((item, index) => {
      const row = rows[index];
      const merged = withRowIds(item, row);
      const id = isPlainObject(row) ? row.id : undefined;
      return isPlainObject(merged) && id !== undefined
        ? { ...merged, id }
        : merged;
    });
  }
  if (isPlainObject(value)) {
    if ("root" in value) return value;
    const storedObject = isPlainObject(stored) ? stored : {};
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        withRowIds(child, storedObject[key]),
      ]),
    );
  }
  return value;
}

/**
 * `stored` with each blank (missing, null or "") filled from `seed`, so a
 * field added after a document was seeded gets its starting copy and what
 * editors wrote stays. Arrays and rich text are kept as stored.
 */
export function fillBlanks(stored: unknown, seed: unknown): unknown {
  if (stored === undefined || stored === null || stored === "") return seed;
  if (!isPlainObject(stored) || !isPlainObject(seed) || "root" in seed) {
    return stored;
  }
  const filled = { ...stored };
  for (const [key, value] of Object.entries(seed)) {
    filled[key] = fillBlanks(stored[key], value);
  }
  return filled;
}
