import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";

import {
  parsePreviewCookie,
  previewPath,
  verifyPreviewParams,
} from "./preview";

const SECRET = "test-preview-secret-0000000000000000";
const NOW = 1_790_000_000_000;

/** Builds a link the way the CMS does: canonical string joined by `\n`. */
function link(values: Record<string, string>) {
  const fields = ["collection", "global", "id", "slug", "locale", "exp"];
  const canonical = fields.map((field) => values[field] ?? "").join("\n");
  const search = new URLSearchParams(values);
  search.set(
    "sig",
    createHmac("sha256", SECRET).update(canonical).digest("hex"),
  );
  return search;
}

const exp = String(NOW / 1000 + 3600);

describe("verifyPreviewParams", () => {
  it("accepts a valid collection link", () => {
    const params = link({
      collection: "posts",
      id: "12",
      slug: "hola",
      locale: "es",
      exp,
    });
    assert.deepEqual(verifyPreviewParams(SECRET, params, NOW), {
      collection: "posts",
      global: "",
      id: "12",
      slug: "hola",
      locale: "es",
      exp: Number(exp),
    });
  });

  it("rejects tampered, expired and malformed links", () => {
    const params = link({
      collection: "posts",
      id: "12",
      slug: "hola",
      locale: "es",
      exp,
    });
    params.set("id", "13");
    assert.equal(verifyPreviewParams(SECRET, params, NOW), null);

    const expired = link({
      global: "home",
      locale: "es",
      exp: String(NOW / 1000 - 1),
    });
    assert.equal(verifyPreviewParams(SECRET, expired, NOW), null);

    const both = link({
      collection: "posts",
      global: "home",
      locale: "es",
      exp,
    });
    assert.equal(verifyPreviewParams(SECRET, both, NOW), null);

    const badLocale = link({ global: "home", locale: "fr", exp });
    assert.equal(verifyPreviewParams(SECRET, badLocale, NOW), null);

    const wrongKey = link({ global: "home", locale: "es", exp });
    assert.equal(verifyPreviewParams("another-secret", wrongKey, NOW), null);
  });
});

describe("previewPath", () => {
  const base = { collection: "", global: "", id: "", slug: "", exp: 0 };

  it("opens a committee site on its home page", () => {
    assert.equal(
      previewPath({
        ...base,
        collection: "committee-sites",
        id: "1",
        locale: "en",
      }),
      "/en",
    );
  });

  it("maps documents to their localised URL", () => {
    assert.equal(
      previewPath({
        ...base,
        collection: "experiences",
        slug: "ana",
        locale: "es",
      }),
      "/es/experiencias/ana",
    );
    assert.equal(
      previewPath({ ...base, global: "join", locale: "en" }),
      "/en/get-involved",
    );
    assert.equal(
      previewPath({ ...base, collection: "posts", locale: "es" }),
      "/es/blog",
    );
    assert.equal(
      previewPath({ ...base, collection: "posts", id: "12", locale: "es" }),
      "/es/blog/12",
    );
    assert.equal(
      previewPath({
        ...base,
        collection: "committee-pages",
        id: "4",
        slug: "acull-en-practiques",
        locale: "ca",
      }),
      "/ca/acull-en-practiques",
    );
    assert.equal(
      previewPath({ ...base, global: "unknown", locale: "es" }),
      null,
    );
  });
});

describe("parsePreviewCookie", () => {
  it("reads the document the preview route recorded", () => {
    assert.deepEqual(
      parsePreviewCookie(
        JSON.stringify({ collection: "posts", id: "12", locale: "es" }),
      ),
      { collection: "posts", id: "12", locale: "es" },
    );
    assert.deepEqual(parsePreviewCookie(JSON.stringify({ global: "home" })), {
      global: "home",
    });
  });

  it("rejects missing, malformed and empty cookies", () => {
    assert.equal(parsePreviewCookie(undefined), null);
    assert.equal(parsePreviewCookie("{not json"), null);
    assert.equal(parsePreviewCookie(JSON.stringify({ id: "1" })), null);
    assert.equal(parsePreviewCookie("null"), null);
  });

  it("drops an unknown locale", () => {
    assert.deepEqual(
      parsePreviewCookie(JSON.stringify({ global: "home", locale: "fr" })),
      { global: "home" },
    );
  });
});
