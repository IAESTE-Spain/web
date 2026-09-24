import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";

import {
  createPreviewSearchParams,
  PREVIEW_TTL_SECONDS,
  verifyPreviewSearchParams,
} from "./preview-token";

const SECRET = "a".repeat(32);
const NOW = Date.UTC(2026, 8, 24, 12, 30);

describe("preview links", () => {
  it("round-trips a collection link", () => {
    const search = createPreviewSearchParams(
      SECRET,
      { collection: "posts", id: 12, slug: "hola", locale: "en" },
      NOW,
    );
    const verified = verifyPreviewSearchParams(SECRET, search, NOW);
    assert.deepEqual(verified, {
      collection: "posts",
      global: "",
      id: "12",
      slug: "hola",
      locale: "en",
      exp: search.get("exp"),
    });
  });

  it("pins the wire format the site verifies", () => {
    const search = createPreviewSearchParams(
      SECRET,
      { global: "home", locale: "es" },
      NOW,
    );
    assert.deepEqual([...search.keys()], ["global", "locale", "exp", "sig"]);

    const canonical = ["", "home", "", "", "es", search.get("exp")].join("\n");
    const expected = createHmac("sha256", SECRET)
      .update(canonical)
      .digest("hex");
    assert.equal(search.get("sig"), expected);
  });

  it("keeps the link stable within a window and valid for at least one TTL", () => {
    const first = createPreviewSearchParams(
      SECRET,
      { global: "home", locale: "es" },
      NOW,
    );
    const later = createPreviewSearchParams(
      SECRET,
      { global: "home", locale: "es" },
      NOW + 1000,
    );
    assert.equal(first.toString(), later.toString());

    const exp = Number(first.get("exp"));
    assert.ok(exp * 1000 - NOW >= PREVIEW_TTL_SECONDS * 1000);
    assert.ok(exp * 1000 - NOW <= 2 * PREVIEW_TTL_SECONDS * 1000);
  });

  it("rejects tampering, a wrong secret and expiry", () => {
    const search = createPreviewSearchParams(
      SECRET,
      { collection: "posts", id: 1, slug: "a", locale: "es" },
      NOW,
    );

    const tampered = new URLSearchParams(search);
    tampered.set("id", "2");
    assert.equal(verifyPreviewSearchParams(SECRET, tampered, NOW), null);

    assert.equal(verifyPreviewSearchParams("b".repeat(32), search, NOW), null);

    const expiry = Number(search.get("exp")) * 1000;
    assert.equal(verifyPreviewSearchParams(SECRET, search, expiry + 1), null);
  });
});
