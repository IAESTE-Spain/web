import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { FlattenedField } from "payload";

import type { KeyOf } from "./collections";
import type { DocShape, IdOf } from "./normalize";
import { flattenDoc, toLocaleData, topField } from "./normalize";

const fields = [
  { name: "title", type: "text", localized: true },
  {
    name: "hero",
    type: "group",
    flattenedFields: [
      { name: "heading", type: "text", localized: true },
      { name: "image", type: "upload", relationTo: "media" },
    ],
  },
  {
    name: "stats",
    type: "array",
    flattenedFields: [
      { name: "value", type: "text" },
      { name: "label", type: "text", localized: true },
    ],
  },
  { name: "tags", type: "relationship", relationTo: "tags", hasMany: true },
] as unknown as FlattenedField[];

const shape: DocShape = { fields, drafts: true, upload: false };

const keys: Record<string, Record<number, string>> = {
  media: { 7: "hero.jpg" },
  tags: { 3: "news" },
};
const keyOf: KeyOf = (collection, id) => keys[collection]?.[id as number];
const idOf: IdOf = (ref) =>
  ref.key === "hero.jpg" ? 70 : ref.key === "news" ? 30 : undefined;

const raw = {
  id: 1,
  updatedAt: "2026-01-01",
  _status: "published",
  title: { es: "Hola", en: "Hello", ca: null },
  hero: { heading: { es: "Bienvenida" }, image: 7 },
  stats: [
    { id: "row1", value: "10", label: { es: "países", en: "countries" } },
  ],
  tags: [3, 99],
};

describe("flattenDoc", () => {
  it("keys fields by path and language, without ids or empty values", () => {
    assert.deepEqual(flattenDoc(shape, raw, keyOf), {
      "title@es": "Hola",
      "title@en": "Hello",
      "hero.heading@es": "Bienvenida",
      "hero.image": { $ref: "media", key: "hero.jpg" },
      stats: [{ value: "10", label: { es: "países", en: "countries" } }],
      tags: [
        { $ref: "tags", key: "news" },
        { $ref: "tags", id: 99 },
      ],
      _status: "published",
    });
  });

  it("gives a document with nothing in it no status", () => {
    assert.deepEqual(flattenDoc(shape, { _status: "draft" }, keyOf), {});
  });
});

describe("toLocaleData", () => {
  const flat = flattenDoc(shape, { ...raw, tags: [3] }, keyOf);

  it("writes one language with ids for relations", () => {
    assert.deepEqual(toLocaleData(shape, flat, "en", idOf), {
      title: "Hello",
      hero: { image: 70 },
      stats: [{ value: "10", label: "countries" }],
      tags: [30],
    });
  });

  it("clears a field only where the stored document has a value", () => {
    const only = new Set(["title"]);
    assert.deepEqual(toLocaleData(shape, flat, "ca", idOf, { only }), {});
    assert.deepEqual(
      toLocaleData(shape, flat, "ca", idOf, {
        only,
        stored: { "title@ca": "Hola" },
      }),
      {
        title: null,
      },
    );
  });
});

describe("topField", () => {
  it("names the top-level field of a path", () => {
    assert.equal(topField("hero.heading@en"), "hero");
    assert.equal(topField("stats"), "stats");
    assert.equal(topField("title@es"), "title");
  });
});
