const COMBINING_MARKS = /\p{M}+/gu;
const NON_SLUG = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;

/** Longest slug we generate. Editors can still type a longer one. */
export const SLUG_MAX_LENGTH = 80;

/**
 * URL-safe slug from any Spanish or English text: accents are dropped,
 * `ñ` becomes `n`, and anything that is not a letter or digit becomes a
 * single hyphen. "¿Qué es IAESTE?" becomes `que-es-iaeste`.
 */
export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .replace(NON_SLUG, "-")
    .replace(EDGE_HYPHENS, "")
    .slice(0, SLUG_MAX_LENGTH)
    .replace(EDGE_HYPHENS, "");
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(value: unknown): value is string {
  return typeof value === "string" && SLUG_PATTERN.test(value);
}
