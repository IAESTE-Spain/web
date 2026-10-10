import { locales } from "@iaeste/validators/locale";

import type { Block, Inline, Locale, RichText } from "../types";

/** A value written once per locale. */
export type Localized<T> = Record<Locale, T>;

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

type Part = string | { text: string; href: string };

function inline(part: Part): Inline {
  return typeof part === "string"
    ? { type: "text", text: part }
    : { type: "link", text: part.text, href: part.href };
}

/** A paragraph from plain strings and `{ text, href }` links. */
export function p(...parts: Part[]): Block {
  return { type: "paragraph", children: parts.map(inline) };
}

export function h2(text: string): Block {
  return { type: "heading", level: 2, text };
}

export function h3(text: string): Block {
  return { type: "heading", level: 3, text };
}

/** A bulleted list. Each item is a string, or a bold lead-in plus text. */
export function ul(...items: (string | [string, string])[]): Block {
  return {
    type: "list",
    items: items.map((item) =>
      typeof item === "string"
        ? [{ type: "text", text: item }]
        : [
            { type: "text", text: item[0], bold: true },
            { type: "text", text: ` ${item[1]}` },
          ],
    ),
  };
}

export function quote(text: string, cite?: string): Block {
  return { type: "quote", text, cite };
}

export function rich(...blocks: Block[]): RichText {
  return blocks;
}

/**
 * A document whose fields may be written once per locale. `slugs` always
 * keeps every locale, since hreflang needs all of them.
 */
export type LocalizedDoc<T> = {
  [K in keyof T]: K extends "slugs" ? T[K] : T[K] | Localized<T[K]>;
};

function isLocalized(value: unknown): value is Localized<unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const keys = Object.keys(value);
  return (
    keys.length === locales.length &&
    locales.every((locale) => keys.includes(locale))
  );
}

/** Resolves every per-locale field of a fixture document to one locale. */
export function localizeDoc<T extends object>(
  doc: LocalizedDoc<T>,
  locale: Locale,
): T {
  const entries = Object.entries(doc).map(([key, value]) => [
    key,
    key !== "slugs" && isLocalized(value) ? value[locale] : value,
  ]);
  return Object.fromEntries(entries) as T;
}
