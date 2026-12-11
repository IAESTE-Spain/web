/**
 * A document as content migrations see it: one entry per field, keyed by its
 * dot path through groups and named tabs, with `@<locale>` appended for a
 * localised field. Values are normalised (see `normalize.ts`): no row ids,
 * no timestamps, relations as `Ref`s, and empty fields left out.
 */
export type FlatDoc = Record<string, unknown>;

/**
 * A relation to another document by its content key, which stays the same
 * across databases, where ids do not. `id` is set instead of `key` when the
 * related document is not content (a user, a trashed document): such a
 * value never matches anything a migration expects.
 */
export interface Ref {
  $ref: string;
  key?: string;
  id?: unknown;
}

/** Everything a database holds that content migrations manage. */
export interface ContentSnapshot {
  globals: Record<string, FlatDoc>;
  collections: Record<string, Record<string, FlatDoc>>;
}

export type ContentTarget =
  { global: string } | { collection: string; key: string };

/**
 * One field to change. `from` is the value the field must still hold, or
 * left out when it must be empty; `to` is the new value, or left out to
 * empty it. A field holding anything else was edited in the CMS and is left
 * alone.
 */
export interface FieldChange {
  path: string;
  from?: unknown;
  to?: unknown;
}

export type ContentOperation =
  | { op: "update"; target: ContentTarget; changes: FieldChange[] }
  /** Creates the document unless one with the same key exists. */
  | { op: "create"; collection: string; key: string; doc: FlatDoc }
  /** Deletes the document only while it still holds exactly `doc`. */
  | { op: "delete"; collection: string; key: string; doc: FlatDoc };

/** The data file of one content migration. */
export interface ContentChanges {
  /**
   * Written against a database without content: the whole starting
   * content. Applied only to a database that has none, so a database that
   * already has content, edited or not, is left as it is.
   */
  onlyIntoEmptyDatabase?: boolean;
  operations: ContentOperation[];
}
