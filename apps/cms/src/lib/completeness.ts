/**
 * Per-language completeness of a document. Pure so the admin component and
 * tests share it. The input is a document read with `locale=all`, where each
 * localised field holds `{ es: …, en: … }`.
 */

export interface TrackedField {
  /** Dot path to a localised field, e.g. `title` or `hero.heading`. */
  path: string;
  label: string;
}

export interface LocaleCompleteness {
  locale: string;
  filled: number;
  total: number;
  missing: string[];
}

function hasText(node: unknown): boolean {
  if (!node || typeof node !== "object") return false;
  const record = node as Record<string, unknown>;
  if (typeof record.text === "string" && record.text.trim() !== "") return true;
  if (record.type === "upload") return true;
  return Array.isArray(record.children) && record.children.some(hasText);
}

/** Whether a value counts as written: non-blank text, rich text or a relation. */
export function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim() !== "";
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") {
    if ("root" in value) return hasText(value.root);
    return true;
  }
  return true;
}

function localisedValue(doc: unknown, path: string, locale: string): unknown {
  let current: unknown = doc;
  for (const key of path.split(".")) {
    if (!current || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  if (!current || typeof current !== "object" || Array.isArray(current)) {
    return undefined;
  }
  return (current as Record<string, unknown>)[locale];
}

export function computeCompleteness(
  doc: unknown,
  fields: readonly TrackedField[],
  locales: readonly string[],
): LocaleCompleteness[] {
  return locales.map((locale) => {
    const missing = fields
      .filter((field) => !isFilled(localisedValue(doc, field.path, locale)))
      .map((field) => field.label);
    return {
      locale,
      filled: fields.length - missing.length,
      total: fields.length,
      missing,
    };
  });
}
