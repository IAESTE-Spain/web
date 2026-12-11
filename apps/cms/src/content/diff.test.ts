import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { ContentSnapshot } from "./types";
import { diffDocs, diffSnapshots } from "./diff";

const order = ["committees", "posts"];

function snapshot(partial: Partial<ContentSnapshot>): ContentSnapshot {
  return { globals: {}, collections: {}, ...partial };
}

describe("diffDocs", () => {
  it("lists changed, added and emptied fields with what they held", () => {
    assert.deepEqual(
      diffDocs(
        { "title@es": "Hola", "title@en": "Hello", stats: [{ value: "1" }] },
        { "title@es": "Hola", "title@en": "Hi", "intro@es": "Nuevo" },
      ),
      [
        { path: "intro@es", to: "Nuevo" },
        { path: "stats", from: [{ value: "1" }] },
        { path: "title@en", from: "Hello", to: "Hi" },
      ],
    );
  });

  it("ignores key order inside values", () => {
    assert.deepEqual(
      diffDocs({ a: { x: 1, y: 2 } }, { a: { y: 2, x: 1 } }),
      [],
    );
  });
});

describe("diffSnapshots", () => {
  const before = snapshot({
    globals: { home: { "hero.heading@es": "Antes" } },
    collections: {
      committees: { lleida: { slug: "lleida" }, vigo: { slug: "vigo" } },
      posts: { hola: { "title@es": "Hola" }, viejo: { "title@es": "Viejo" } },
    },
  });
  const after = snapshot({
    globals: { home: { "hero.heading@es": "Después" } },
    collections: {
      committees: { lleida: { slug: "lleida" }, leon: { slug: "leon" } },
      posts: {
        hola: { "title@es": "Hola de nuevo" },
        nuevo: { "title@es": "Nuevo" },
      },
    },
  });

  it("creates first, then updates, then deletes in reverse order", () => {
    const { operations, onlyIntoEmptyDatabase } = diffSnapshots(
      before,
      after,
      order,
      false,
    );
    assert.equal(onlyIntoEmptyDatabase, undefined);
    assert.deepEqual(
      operations.map((op) =>
        op.op === "update"
          ? `update ${"global" in op.target ? op.target.global : op.target.key}`
          : `${op.op} ${op.collection}/${op.key}`,
      ),
      [
        "create committees/leon",
        "create posts/nuevo",
        "update home",
        "update hola",
        "delete posts/viejo",
        "delete committees/vigo",
      ],
    );
  });

  it("keeps the deleted document so the delete can check it is unchanged", () => {
    const deletion = diffSnapshots(before, after, order, false).operations.at(
      -1,
    );
    assert.deepEqual(deletion, {
      op: "delete",
      collection: "committees",
      key: "vigo",
      doc: { slug: "vigo" },
    });
  });

  it("marks changes written against an empty database", () => {
    const changes = diffSnapshots(snapshot({}), after, order, true);
    assert.equal(changes.onlyIntoEmptyDatabase, true);
  });

  it("finds nothing to do between equal snapshots", () => {
    assert.deepEqual(diffSnapshots(after, after, order, true), {
      operations: [],
    });
  });
});
