import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import type {
  CollectionSlug,
  GlobalSlug,
  Payload,
  PayloadRequest,
} from "payload";

import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale } from "@iaeste/validators/locale";

import type { RawDoc } from "./collections";
import type { DocShape, IdOf } from "./normalize";
import type {
  ContentChanges,
  ContentOperation,
  FieldChange,
  FlatDoc,
  Ref,
} from "./types";
import { revalidateEverything } from "../hooks/revalidate";
import { translations, withRowIds } from "../seed/localize";
import { contentCollection, contentCollections } from "./collections";
import { flattenDoc, toLocaleData, topField } from "./normalize";
import {
  asRaw,
  collectionShape,
  ContentIndex,
  globalShape,
  readGlobal,
} from "./snapshot";

const settings = { enabled: true, revalidate: true };

/**
 * `enabled: false` makes content migrations do nothing, for tests that build
 * their own content on a migrated database. `revalidate: false` skips the
 * call to the public site once a migration has changed something.
 */
export function configureContentMigrations(next: Partial<typeof settings>) {
  Object.assign(settings, next);
}

export interface ApplyReport {
  applied: string[];
  skipped: string[];
}

type Status = "draft" | "published";

/** Reads a content migration's data file, `content/<migration name>.json`. */
export function readContentChanges(migrationUrl: string): ContentChanges {
  const file = fileURLToPath(migrationUrl);
  const name = path.basename(file, path.extname(file));
  const data = path.join(path.dirname(file), "content", `${name}.json`);
  return JSON.parse(readFileSync(data, "utf8")) as ContentChanges;
}

/** The `up` of every content migration. */
export async function applyContentMigration(
  payload: Payload,
  req: PayloadRequest,
  migrationUrl: string,
): Promise<void> {
  if (!settings.enabled) return;
  await applyContent(payload, req, readContentChanges(migrationUrl));
}

function describe(op: ContentOperation, change?: FieldChange): string {
  const target =
    op.op === "update"
      ? "global" in op.target
        ? `global ${op.target.global}`
        : `${op.target.collection} ${op.target.key}`
      : `${op.collection} ${op.key}`;
  return change ? `${target}: ${change.path}` : `${op.op} ${target}`;
}

function statusOf(flat: FlatDoc): Status {
  return flat._status === "draft" ? "draft" : "published";
}

async function hasContent(
  payload: Payload,
  req: PayloadRequest,
): Promise<boolean> {
  for (const { slug } of contentCollections) {
    const { totalDocs } = await payload.count({
      collection: slug as CollectionSlug,
      req,
      trash: true,
    });
    if (totalDocs > 0) return true;
  }
  for (const { slug } of payload.config.globals) {
    const flat = flattenDoc(
      globalShape(payload, slug),
      await readGlobal(payload, req, slug),
      () => undefined,
    );
    if (Object.keys(flat).length > 0) return true;
  }
  return false;
}

/** A document to write, wherever it lives. */
type Place = { global: string } | { collection: string; id: number | string };

class Applier {
  readonly report: ApplyReport = { applied: [], skipped: [] };
  readonly #deferred: { collection: string; key: string; doc: FlatDoc }[] = [];

  constructor(
    private readonly payload: Payload,
    private readonly req: PayloadRequest,
    private readonly index: ContentIndex,
  ) {}

  #skip(what: string, why: string) {
    this.report.skipped.push(`${what} (${why})`);
    this.payload.logger.warn(`Content migration: skipped ${what}: ${why}`);
  }

  /** Strict: every relation must point to a document that exists. */
  readonly #idOf: IdOf = (ref: Ref) => {
    const id = this.index.idOf(ref);
    if (id === undefined) {
      throw new Error(
        `Content migration: no ${ref.$ref} «${ref.key ?? String(ref.id)}»`,
      );
    }
    return id;
  };

  async #readRaw(place: Place, locale: Locale): Promise<RawDoc> {
    if ("global" in place) {
      return asRaw(
        await this.payload.findGlobal({
          slug: place.global as GlobalSlug,
          req: this.req,
          locale,
          draft: true,
          depth: 0,
        }),
      );
    }
    return asRaw(
      await this.payload.findByID({
        collection: place.collection as CollectionSlug,
        id: place.id,
        req: this.req,
        locale,
        draft: true,
        depth: 0,
      }),
    );
  }

  async #save(
    place: Place,
    locale: Locale,
    data: RawDoc,
    shape: DocShape,
    status: Status,
  ) {
    const body = shape.drafts ? { ...data, _status: status } : data;
    const draft = shape.drafts && status === "draft";
    if ("global" in place) {
      await this.payload.updateGlobal({
        slug: place.global as GlobalSlug,
        req: this.req,
        locale,
        draft,
        data: body,
      });
    } else {
      await this.payload.update({
        collection: place.collection as CollectionSlug,
        id: place.id,
        req: this.req,
        locale,
        draft,
        data: body,
      });
    }
  }

  /**
   * Writes the given top-level fields of `flat` in every language, Spanish
   * first. Payload keeps one set of array rows for every language, so the
   * translations reuse the row ids the Spanish write created.
   */
  async #write(
    place: Place,
    shape: DocShape,
    flat: FlatDoc,
    idOf: IdOf,
    options: { only?: ReadonlySet<string>; stored: FlatDoc },
  ) {
    const status = statusOf(flat);
    await this.#save(
      place,
      defaultLocale,
      toLocaleData(shape, flat, defaultLocale, idOf, options),
      shape,
      status,
    );
    await this.#translate(place, shape, flat, idOf, options, status);
  }

  /**
   * Writes each translation after the Spanish version, reusing the row ids
   * the Spanish write created. A language with nothing of its own to write
   * is skipped: Payload checks required fields in the language it saves,
   * and a translation may have none of them yet.
   */
  async #translate(
    place: Place,
    shape: DocShape,
    flat: FlatDoc,
    idOf: IdOf,
    options: { only?: ReadonlySet<string>; stored?: FlatDoc },
    status: Status,
  ) {
    const stored = await this.#readRaw(place, defaultLocale);
    const untranslated = toLocaleData(shape, flat, "", idOf, options);
    for (const locale of translations) {
      const data = toLocaleData(shape, flat, locale, idOf, options);
      if (isDeepStrictEqual(data, untranslated)) continue;
      await this.#save(
        place,
        locale,
        withRowIds(data, stored) as RawDoc,
        shape,
        status,
      );
    }
  }

  async update(op: Extract<ContentOperation, { op: "update" }>) {
    let place: Place;
    let shape: DocShape;
    let raw: RawDoc;
    if ("global" in op.target) {
      place = { global: op.target.global };
      shape = globalShape(this.payload, op.target.global);
      raw = await readGlobal(this.payload, this.req, op.target.global);
    } else {
      const { collection, key } = op.target;
      const found = this.index.get(collection, key);
      if (!found) {
        this.#skip(
          describe(op),
          this.index.isAmbiguous(collection, key)
            ? "several documents have this key"
            : "not found",
        );
        return;
      }
      place = { collection, id: found.id as number | string };
      shape = collectionShape(this.payload, collection);
      raw = found;
    }

    const current = flattenDoc(shape, raw, this.index.keyOf);
    const next = { ...current };
    const fields = new Set<string>();
    for (const change of op.changes) {
      const value = current[change.path];
      if (isDeepStrictEqual(value, change.to)) continue;
      if (!isDeepStrictEqual(value, change.from)) {
        this.#skip(describe(op, change), "changed in the CMS");
        continue;
      }
      next[change.path] = change.to;
      fields.add(topField(change.path));
      this.report.applied.push(describe(op, change));
    }
    if (fields.size === 0) return;
    fields.delete("_status");
    await this.#write(place, shape, next, this.#idOf, {
      only: fields,
      stored: current,
    });
  }

  async create(op: Extract<ContentOperation, { op: "create" }>) {
    const { collection, key, doc } = op;
    const shape = collectionShape(this.payload, collection);
    const existing = this.index.get(collection, key);
    if (existing || this.index.isAmbiguous(collection, key)) {
      const same =
        existing &&
        isDeepStrictEqual(flattenDoc(shape, existing, this.index.keyOf), doc);
      if (!same) this.#skip(describe(op), "a document with this key exists");
      return;
    }

    // Links to documents created later are filled in once they exist.
    const unresolved: Ref[] = [];
    const lenient: IdOf = (ref) => {
      const id = this.index.idOf(ref);
      if (id === undefined) unresolved.push(ref);
      return id;
    };
    const status = statusOf(doc);
    const data = toLocaleData(shape, doc, defaultLocale, lenient);
    const created = await this.payload.create({
      collection: collection as CollectionSlug,
      req: this.req,
      locale: defaultLocale,
      draft: shape.drafts && status === "draft",
      data: shape.drafts ? { ...data, _status: status } : data,
      file: shape.upload ? this.#file(collection, doc) : undefined,
    });
    const place: Place = { collection, id: created.id };
    this.index.add(collection, key, { id: created.id });
    await this.#translate(place, shape, doc, lenient, {}, status);
    if (unresolved.length > 0) this.#deferred.push({ collection, key, doc });
    this.report.applied.push(describe(op));
  }

  #file(collection: string, doc: FlatDoc) {
    const { filesDir } = contentCollection(collection);
    const name = doc.filename;
    if (!filesDir || typeof name !== "string") {
      throw new Error(
        `Content migration: no file for a new ${collection} document`,
      );
    }
    const data = readFileSync(path.join(filesDir, name));
    return { data, name, size: data.length, mimetype: mimeType(name) };
  }

  async finishDeferred() {
    for (const { collection, key, doc } of this.#deferred) {
      const found = this.index.get(collection, key);
      if (!found) continue;
      const place: Place = { collection, id: found.id as number | string };
      await this.#write(
        place,
        collectionShape(this.payload, collection),
        doc,
        this.#idOf,
        { stored: doc },
      );
    }
  }

  async delete(op: Extract<ContentOperation, { op: "delete" }>) {
    const { collection, key, doc } = op;
    const found = this.index.get(collection, key);
    if (!found) return;
    const shape = collectionShape(this.payload, collection);
    if (!isDeepStrictEqual(flattenDoc(shape, found, this.index.keyOf), doc)) {
      this.#skip(describe(op), "changed in the CMS");
      return;
    }
    const id = found.id as number | string;
    const slug = collection as CollectionSlug;
    if (this.payload.collections[slug].config.trash) {
      await this.payload.update({
        collection: slug,
        id,
        req: this.req,
        data: { deletedAt: new Date().toISOString() },
      });
    } else {
      await this.payload.delete({ collection: slug, id, req: this.req });
    }
    this.index.remove(collection, key);
    this.report.applied.push(describe(op));
  }
}

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
};

function mimeType(name: string): string {
  return (
    MIME_TYPES[path.extname(name).toLowerCase()] ?? "application/octet-stream"
  );
}

/**
 * Applies a content migration's changes. Every change is checked against
 * what the database holds first: a field, or a document to delete, that no
 * longer holds the value the migration was written against was edited in
 * the CMS, and is skipped with a warning rather than overwritten.
 */
export async function applyContent(
  payload: Payload,
  req: PayloadRequest,
  changes: ContentChanges,
): Promise<ApplyReport> {
  const skipRevalidation = req.context.skipRevalidation;
  req.context.skipRevalidation = true;
  try {
    if (changes.onlyIntoEmptyDatabase && (await hasContent(payload, req))) {
      payload.logger.info(
        "Content migration: the database already has content; starting content not applied",
      );
      return { applied: [], skipped: [] };
    }
    const applier = new Applier(
      payload,
      req,
      await ContentIndex.read(payload, req),
    );
    for (const op of changes.operations) {
      if (op.op === "create") await applier.create(op);
      else if (op.op === "update") await applier.update(op);
      else await applier.delete(op);
    }
    await applier.finishDeferred();

    const { applied, skipped } = applier.report;
    payload.logger.info(
      `Content migration: ${applied.length} changes applied, ${skipped.length} skipped`,
    );
    if (applied.length > 0 && settings.revalidate)
      await revalidateEverything(req);
    return applier.report;
  } finally {
    req.context.skipRevalidation = skipRevalidation;
  }
}
