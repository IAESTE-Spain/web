import path from "node:path";
import { fileURLToPath } from "node:url";

import { defaultLocale } from "@iaeste/validators/locale";

/** Resolves a relation by id to the related document's content key. */
export type KeyOf = (collection: string, id: unknown) => string | undefined;

/** A document as read with `locale: "all"` and `depth: 0`. */
export type RawDoc = Record<string, unknown>;

export interface ContentCollection {
  slug: string;
  /**
   * What identifies a document in every database. Built from the raw
   * document; relations in it may only point to collections listed
   * earlier.
   */
  key: (doc: RawDoc, keyOf: KeyOf) => string | undefined;
  /** For an upload collection: where a migration finds the file to upload. */
  filesDir?: string;
}

const webPublic = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../web/public",
);

function inDefaultLocale(value: unknown): unknown {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)[defaultLocale]
    : value;
}

function text(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

/** `<committee>/<value>` for a committee's document, `<value>` otherwise. */
function scoped(doc: RawDoc, value: unknown, keyOf: KeyOf) {
  const own = text(inDefaultLocale(value));
  if (own === undefined) return undefined;
  if (doc.committee === null || doc.committee === undefined) return own;
  const committee = keyOf("committees", doc.committee);
  return committee === undefined ? undefined : `${committee}/${own}`;
}

/**
 * The collections content migrations manage, in the order they are created:
 * a document's relations point to collections earlier in the list, except
 * links between documents of the same kind, which are filled in afterwards.
 * `users` is not content. A new collection must be added here or to
 * `notContent`; `collections.test.ts` checks that every collection is one or
 * the other.
 */
export const contentCollections: ContentCollection[] = [
  { slug: "committees", key: (doc) => text(doc.slug) },
  { slug: "tags", key: (doc) => text(inDefaultLocale(doc.slug)) },
  {
    slug: "media",
    key: (doc) => text(doc.filename),
    filesDir: path.join(webPublic, "images"),
  },
  {
    slug: "brand-files",
    key: (doc) => text(doc.filename),
    filesDir: path.join(webPublic, "brand/files"),
  },
  { slug: "posts", key: (doc, keyOf) => scoped(doc, doc.slug, keyOf) },
  { slug: "events", key: (doc, keyOf) => scoped(doc, doc.slug, keyOf) },
  { slug: "experiences", key: (doc, keyOf) => scoped(doc, doc.slug, keyOf) },
  { slug: "faq", key: (doc, keyOf) => scoped(doc, doc.question, keyOf) },
  { slug: "team", key: (doc, keyOf) => scoped(doc, doc.name, keyOf) },
  {
    slug: "committee-pages",
    key: (doc, keyOf) => scoped(doc, doc.slug, keyOf),
  },
  {
    slug: "committee-sites",
    key: (doc, keyOf) => keyOf("committees", doc.committee),
  },
];

export const notContent = ["users"];

export function contentCollection(slug: string): ContentCollection {
  const found = contentCollections.find((entry) => entry.slug === slug);
  if (!found) throw new Error(`«${slug}» is not a content collection`);
  return found;
}
