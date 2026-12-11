import type { FlattenedBlock, FlattenedField } from "payload";

import { locales } from "@iaeste/validators/locale";

import type { KeyOf } from "./collections";
import type { FlatDoc, Ref } from "./types";

/**
 * Turns documents read with `locale: "all"` and `depth: 0` into `FlatDoc`s,
 * and back into the data a Local API write takes, one language at a time.
 * Both directions walk the Payload configuration, which says which fields
 * are localised, which are groups and which are relations.
 */

type Data = Record<string, unknown>;

/** Bookkeeping fields Payload sets itself. `_status` is handled apart. */
const SYSTEM_FIELDS = new Set([
  "id",
  "createdAt",
  "updatedAt",
  "deletedAt",
  "_status",
]);

/** Fields Payload derives from an uploaded file. `filename` stays: it is the key. */
const UPLOAD_FIELDS = new Set([
  "url",
  "thumbnailURL",
  "mimeType",
  "filesize",
  "width",
  "height",
  "sizes",
]);

export function isPlainObject(value: unknown): value is Data {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isEmpty(value: unknown): boolean {
  if (value === undefined || value === null || value === "") return true;
  if (Array.isArray(value)) return value.length === 0;
  return isPlainObject(value) && Object.keys(value).length === 0;
}

export function isRef(value: unknown): value is Ref {
  return isPlainObject(value) && typeof value.$ref === "string";
}

function storedFields(fields: FlattenedField[], upload: boolean) {
  return fields.filter(
    (field) =>
      "name" in field &&
      !SYSTEM_FIELDS.has(field.name) &&
      !(upload && UPLOAD_FIELDS.has(field.name)) &&
      field.type !== "join" &&
      !("virtual" in field && field.virtual),
  );
}

function blockFor(
  field: Extract<FlattenedField, { type: "blocks" }>,
  blockType: unknown,
): FlattenedBlock {
  const block = field.blocks.find((entry) => entry.slug === blockType);
  if (!block) {
    throw new Error(`Unknown block «${String(blockType)}» in ${field.name}`);
  }
  return block;
}

// --- reading -----------------------------------------------------------

function refTo(collection: string, value: unknown, keyOf: KeyOf): Ref {
  const id = isPlainObject(value) ? value.id : value;
  const key = keyOf(collection, id);
  return key === undefined
    ? { $ref: collection, id }
    : { $ref: collection, key };
}

/** Lexical JSON without node ids, with uploads and internal links as refs. */
function normalizeRichText(node: unknown, keyOf: KeyOf): unknown {
  if (Array.isArray(node))
    return node.map((child) => normalizeRichText(child, keyOf));
  if (!isPlainObject(node)) return node;
  const out: Data = {};
  for (const [key, child] of Object.entries(node)) {
    if (key !== "id") out[key] = normalizeRichText(child, keyOf);
  }
  if (typeof node.relationTo === "string" && "value" in node) {
    out.value = refTo(node.relationTo, node.value, keyOf);
  }
  return out;
}

function normalizeValue(
  field: FlattenedField,
  value: unknown,
  keyOf: KeyOf,
): unknown {
  if (isEmpty(value)) return undefined;
  switch (field.type) {
    case "group":
    case "tab":
      return normalizeTree(field.flattenedFields, value, keyOf);
    case "array":
      return (value as unknown[]).map((row) =>
        normalizeTree(field.flattenedFields, row, keyOf),
      );
    case "blocks":
      return (value as Data[]).map((row) => ({
        blockType: row.blockType,
        ...(row.blockName ? { blockName: row.blockName } : {}),
        ...normalizeTree(
          blockFor(field, row.blockType).flattenedFields,
          row,
          keyOf,
        ),
      }));
    case "relationship":
    case "upload": {
      const { relationTo } = field;
      const one = (item: unknown): Ref =>
        typeof relationTo === "string"
          ? refTo(relationTo, item, keyOf)
          : refTo(
              String((item as Data).relationTo),
              (item as Data).value,
              keyOf,
            );
      return field.hasMany ? (value as unknown[]).map(one) : one(value);
    }
    case "richText":
      return normalizeRichText(value, keyOf);
    default:
      return value;
  }
}

/** A nested value (inside an array or block row): localised fields as `{ es, en, ca }`. */
function normalizeTree(
  fields: FlattenedField[],
  data: unknown,
  keyOf: KeyOf,
): Data {
  const out: Data = {};
  if (!isPlainObject(data)) return out;
  for (const field of storedFields(fields, false)) {
    if (!("name" in field)) continue;
    const raw = data[field.name];
    let value: unknown;
    if (field.localized) {
      const byLocale: Data = {};
      for (const locale of locales) {
        const one = normalizeValue(
          field,
          isPlainObject(raw) ? raw[locale] : undefined,
          keyOf,
        );
        if (!isEmpty(one)) byLocale[locale] = one;
      }
      value = byLocale;
    } else {
      value = normalizeValue(field, raw, keyOf);
    }
    if (!isEmpty(value)) out[field.name] = value;
  }
  return out;
}

function flattenInto(
  out: FlatDoc,
  fields: FlattenedField[],
  data: unknown,
  prefix: string,
  keyOf: KeyOf,
  upload: boolean,
) {
  const record = isPlainObject(data) ? data : {};
  for (const field of storedFields(fields, upload)) {
    if (!("name" in field)) continue;
    const path = `${prefix}${field.name}`;
    const raw = record[field.name];
    if (field.localized) {
      for (const locale of locales) {
        const value = normalizeValue(
          field,
          isPlainObject(raw) ? raw[locale] : undefined,
          keyOf,
        );
        if (!isEmpty(value)) out[`${path}@${locale}`] = value;
      }
    } else if (field.type === "group" || field.type === "tab") {
      flattenInto(out, field.flattenedFields, raw, `${path}.`, keyOf, false);
    } else {
      const value = normalizeValue(field, raw, keyOf);
      if (!isEmpty(value)) out[path] = value;
    }
  }
}

export interface DocShape {
  fields: FlattenedField[];
  drafts: boolean;
  upload: boolean;
}

/** A raw document as a `FlatDoc`. */
export function flattenDoc(shape: DocShape, raw: Data, keyOf: KeyOf): FlatDoc {
  const out: FlatDoc = {};
  flattenInto(out, shape.fields, raw, "", keyOf, shape.upload);
  // A global nobody has saved still reports a status; with nothing in it,
  // it counts as empty.
  const hasContent = Object.keys(out).length > 0;
  if (shape.drafts && hasContent && typeof raw._status === "string")
    out._status = raw._status;
  return out;
}

/** The top-level field a path belongs to: `hero` for `hero.heading@en`. */
export function topField(path: string): string {
  return (path.split("@")[0] ?? path).split(".")[0] ?? path;
}

// --- writing -----------------------------------------------------------

/** Resolves a ref to an id in this database, or `undefined` if it is not there. */
export type IdOf = (ref: Ref) => number | string | undefined;

function denormalizeRichText(node: unknown, idOf: IdOf): unknown {
  if (Array.isArray(node))
    return node.map((child) => denormalizeRichText(child, idOf));
  if (!isPlainObject(node)) return node;
  if (isRef(node)) return idOf(node) ?? null;
  return Object.fromEntries(
    Object.entries(node).map(([key, child]) => [
      key,
      denormalizeRichText(child, idOf),
    ]),
  );
}

/** What clears a field. The Postgres adapter cannot write `null` to a list. */
function emptyValue(field: FlattenedField): unknown {
  const list =
    field.type === "array" ||
    field.type === "blocks" ||
    ("hasMany" in field && field.hasMany);
  return list ? [] : null;
}

function denormalizeValue(
  field: FlattenedField,
  value: unknown,
  locale: string,
  idOf: IdOf,
): unknown {
  if (value === undefined) return emptyValue(field);
  switch (field.type) {
    case "group":
    case "tab":
      return denormalizeTree(field.flattenedFields, value, locale, idOf);
    case "array":
      return (value as unknown[]).map((row) =>
        denormalizeTree(field.flattenedFields, row, locale, idOf),
      );
    case "blocks":
      return (value as Data[]).map((row) => ({
        blockType: row.blockType,
        ...(row.blockName ? { blockName: row.blockName } : {}),
        ...denormalizeTree(
          blockFor(field, row.blockType).flattenedFields,
          row,
          locale,
          idOf,
        ),
      }));
    case "relationship":
    case "upload": {
      const polymorphic = typeof field.relationTo !== "string";
      const one = (ref: Ref) => {
        const id = idOf(ref);
        if (id === undefined) return undefined;
        return polymorphic ? { relationTo: ref.$ref, value: id } : id;
      };
      if (field.hasMany) {
        return (value as Ref[]).map(one).filter((id) => id !== undefined);
      }
      return one(value as Ref) ?? null;
    }
    case "richText":
      return denormalizeRichText(value, idOf);
    default:
      return value;
  }
}

function denormalizeTree(
  fields: FlattenedField[],
  data: unknown,
  locale: string,
  idOf: IdOf,
): Data {
  const record = isPlainObject(data) ? data : {};
  const out: Data = {};
  for (const field of storedFields(fields, false)) {
    if (!("name" in field)) continue;
    const raw = record[field.name];
    const value = field.localized && isPlainObject(raw) ? raw[locale] : raw;
    // Left out rather than cleared: a row written with its id keeps the
    // other languages' text, and a required field may be empty in a translation.
    if (value !== undefined)
      out[field.name] = denormalizeValue(field, value, locale, idOf);
  }
  return out;
}

interface Build {
  flat: FlatDoc;
  locale: string;
  idOf: IdOf;
  /** Whether the stored document has a value at this path, to clear. */
  stored: (path: string) => boolean;
}

function buildFromFlat(
  fields: FlattenedField[],
  prefix: string,
  build: Build,
  only: ReadonlySet<string> | undefined,
  upload: boolean,
): Data {
  const out: Data = {};
  const set = (field: FlattenedField & { name: string }, path: string) => {
    const value = build.flat[path];
    if (value !== undefined)
      out[field.name] = denormalizeValue(
        field,
        value,
        build.locale,
        build.idOf,
      );
    else if (build.stored(path)) out[field.name] = emptyValue(field);
  };
  for (const field of storedFields(fields, upload)) {
    if (!("name" in field)) continue;
    if (only && !only.has(field.name)) continue;
    const path = `${prefix}${field.name}`;
    if (field.localized) {
      set(field, `${path}@${build.locale}`);
    } else if (field.type === "group" || field.type === "tab") {
      out[field.name] = buildFromFlat(
        field.flattenedFields,
        `${path}.`,
        build,
        undefined,
        false,
      );
    } else {
      set(field, path);
    }
  }
  return out;
}

/**
 * The data to write for one language: every field of `flat`, or only the
 * top-level fields in `only`. A field `flat` leaves empty is cleared where
 * `stored` has a value and left out otherwise, since a required field may
 * be empty in a translation. `filename` is left out; uploads set it from
 * the file.
 */
export function toLocaleData(
  shape: DocShape,
  flat: FlatDoc,
  locale: string,
  idOf: IdOf,
  options: { only?: ReadonlySet<string>; stored?: FlatDoc } = {},
): Data {
  const { only, stored = {} } = options;
  const build: Build = {
    flat,
    locale,
    idOf,
    stored: (path) =>
      Object.keys(stored).some(
        (key) => key === path || key.startsWith(`${path}.`),
      ),
  };
  const data = buildFromFlat(shape.fields, "", build, only, shape.upload);
  delete data.filename;
  return data;
}
