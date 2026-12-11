import type {
  CollectionSlug,
  GlobalSlug,
  Payload,
  PayloadRequest,
} from "payload";

import type { KeyOf, RawDoc } from "./collections";
import type { DocShape, IdOf } from "./normalize";
import type { ContentSnapshot, FlatDoc } from "./types";
import { contentCollections } from "./collections";
import { flattenDoc, isPlainObject } from "./normalize";

/** Payload types `versions` as always set; it is missing without versions. */
function hasDrafts(versions: unknown): boolean {
  return isPlainObject(versions) && Boolean(versions.drafts);
}

export function collectionShape(payload: Payload, slug: string): DocShape {
  const collection = payload.collections[slug as CollectionSlug];
  return {
    fields: collection.config.flattenedFields,
    drafts: hasDrafts(collection.config.versions),
    upload: Boolean(collection.config.upload),
  };
}

export function globalShape(payload: Payload, slug: string): DocShape {
  const global = payload.config.globals.find((entry) => entry.slug === slug);
  if (!global) throw new Error(`Unknown global «${slug}»`);
  return {
    fields: global.flattenedFields,
    drafts: hasDrafts(global.versions),
    upload: false,
  };
}

/** Payload's generated document types, as the plain records this code walks. */
export function asRaw(doc: object): RawDoc {
  return doc as RawDoc;
}

export async function readGlobal(
  payload: Payload,
  req: PayloadRequest,
  slug: string,
): Promise<RawDoc> {
  return asRaw(
    await payload.findGlobal({
      slug: slug as GlobalSlug,
      req,
      locale: "all",
      draft: true,
      depth: 0,
    }),
  );
}

export async function readDocs(
  payload: Payload,
  req: PayloadRequest,
  slug: string,
): Promise<RawDoc[]> {
  const result = await payload.find({
    collection: slug as CollectionSlug,
    req,
    locale: "all",
    draft: true,
    depth: 0,
    pagination: false,
  });
  return result.docs.map(asRaw);
}

/**
 * Every content document of this database by collection and key, with the
 * lookups between ids and keys. Keys two documents share are left out of
 * `byKey`, since neither can be told apart from the other.
 */
export class ContentIndex {
  readonly docs = new Map<string, Map<string, RawDoc>>();
  readonly #keys = new Map<string, Map<unknown, string>>();
  readonly #ambiguous = new Set<string>();

  static async read(
    payload: Payload,
    req: PayloadRequest,
  ): Promise<ContentIndex> {
    const index = new ContentIndex();
    for (const collection of contentCollections) {
      const keys = new Map<unknown, string>();
      const byKey = new Map<string, RawDoc>();
      const shared = new Set<string>();
      for (const doc of await readDocs(payload, req, collection.slug)) {
        const key = collection.key(doc, index.keyOf);
        if (key === undefined) continue;
        keys.set(doc.id, key);
        if (byKey.has(key)) shared.add(key);
        byKey.set(key, doc);
      }
      for (const key of shared) {
        byKey.delete(key);
        index.#ambiguous.add(`${collection.slug}:${key}`);
      }
      index.#keys.set(collection.slug, keys);
      index.docs.set(collection.slug, byKey);
    }
    return index;
  }

  readonly keyOf: KeyOf = (collection, id) =>
    this.#keys.get(collection)?.get(id);

  readonly idOf: IdOf = (ref) => {
    if (ref.key === undefined) return undefined;
    const id = this.docs.get(ref.$ref)?.get(ref.key)?.id;
    return typeof id === "number" || typeof id === "string" ? id : undefined;
  };

  get(collection: string, key: string): RawDoc | undefined {
    return this.docs.get(collection)?.get(key);
  }

  isAmbiguous(collection: string, key: string): boolean {
    return this.#ambiguous.has(`${collection}:${key}`);
  }

  ambiguous(): string[] {
    return [...this.#ambiguous];
  }

  /** Registers a document created after the index was read. */
  add(collection: string, key: string, doc: RawDoc) {
    this.docs.get(collection)?.set(key, doc);
    this.#keys.get(collection)?.set(doc.id, key);
  }

  remove(collection: string, key: string) {
    this.docs.get(collection)?.delete(key);
  }
}

/** Everything content migrations manage in this database. */
export async function readSnapshot(
  payload: Payload,
  req: PayloadRequest,
): Promise<ContentSnapshot> {
  const index = await ContentIndex.read(payload, req);
  const duplicates = index.ambiguous();
  if (duplicates.length > 0) {
    throw new Error(`Documents share a content key: ${duplicates.join(", ")}`);
  }

  const collections: ContentSnapshot["collections"] = {};
  for (const { slug } of contentCollections) {
    const shape = collectionShape(payload, slug);
    const docs: Record<string, FlatDoc> = {};
    for (const [key, raw] of index.docs.get(slug) ?? []) {
      docs[key] = flattenDoc(shape, raw, index.keyOf);
    }
    collections[slug] = docs;
  }

  const globals: ContentSnapshot["globals"] = {};
  for (const { slug } of payload.config.globals) {
    const flat = flattenDoc(
      globalShape(payload, slug),
      await readGlobal(payload, req, slug),
      index.keyOf,
    );
    if (Object.keys(flat).length > 0) globals[slug] = flat;
  }
  return { globals, collections };
}

/**
 * Whether a database holds no content: no content documents, and no global
 * anyone has saved. A global nobody has saved still reads back its fields'
 * default values, so only its missing `createdAt` tells it apart.
 */
export async function isEmptyDatabase(
  payload: Payload,
  req: PayloadRequest,
): Promise<boolean> {
  for (const { slug } of contentCollections) {
    const { totalDocs } = await payload.count({
      collection: slug as CollectionSlug,
      req,
      trash: true,
    });
    if (totalDocs > 0) return false;
  }
  for (const { slug } of payload.config.globals) {
    const raw = await readGlobal(payload, req, slug);
    if (raw.createdAt !== undefined) return false;
  }
  return true;
}
