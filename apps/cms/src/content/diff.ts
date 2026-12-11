import { isDeepStrictEqual } from "node:util";

import type {
  ContentChanges,
  ContentOperation,
  ContentSnapshot,
  FieldChange,
  FlatDoc,
} from "./types";

/** The fields that differ between two versions of a document. */
export function diffDocs(before: FlatDoc, after: FlatDoc): FieldChange[] {
  const paths = [
    ...new Set([...Object.keys(before), ...Object.keys(after)]),
  ].sort();
  const changes: FieldChange[] = [];
  for (const path of paths) {
    const from = before[path];
    const to = after[path];
    if (isDeepStrictEqual(from, to)) continue;
    changes.push({
      path,
      ...(from === undefined ? {} : { from }),
      ...(to === undefined ? {} : { to }),
    });
  }
  return changes;
}

/**
 * What turns a database holding `before` into one holding `after`.
 * `order` is the order collections are created in; deletions run in
 * reverse, so nothing is deleted while something still points to it.
 * `beforeIsEmpty` (see `isEmptyDatabase`) marks the changes as starting
 * content, applied only into a database without content.
 */
export function diffSnapshots(
  before: ContentSnapshot,
  after: ContentSnapshot,
  order: readonly string[],
  beforeIsEmpty: boolean,
): ContentChanges {
  const operations: ContentOperation[] = [];

  for (const slug of order) {
    const was = before.collections[slug] ?? {};
    for (const [key, doc] of Object.entries(after.collections[slug] ?? {})) {
      if (!(key in was))
        operations.push({ op: "create", collection: slug, key, doc });
    }
  }

  const globals = [
    ...new Set([...Object.keys(before.globals), ...Object.keys(after.globals)]),
  ].sort();
  for (const slug of globals) {
    const changes = diffDocs(
      before.globals[slug] ?? {},
      after.globals[slug] ?? {},
    );
    if (changes.length > 0)
      operations.push({ op: "update", target: { global: slug }, changes });
  }

  for (const slug of order) {
    const now = after.collections[slug] ?? {};
    for (const [key, doc] of Object.entries(before.collections[slug] ?? {})) {
      const next = now[key];
      if (!next) continue;
      const changes = diffDocs(doc, next);
      if (changes.length > 0) {
        operations.push({
          op: "update",
          target: { collection: slug, key },
          changes,
        });
      }
    }
  }

  for (const slug of [...order].reverse()) {
    const now = after.collections[slug] ?? {};
    for (const [key, doc] of Object.entries(before.collections[slug] ?? {})) {
      if (!(key in now))
        operations.push({ op: "delete", collection: slug, key, doc });
    }
  }

  return beforeIsEmpty && operations.length > 0
    ? { onlyIntoEmptyDatabase: true, operations }
    : { operations };
}
