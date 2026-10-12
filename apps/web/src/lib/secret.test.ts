import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { bearerToken, secretMatches } from "./secret";

describe("secretMatches", () => {
  it("matches only the exact secret", () => {
    assert.equal(secretMatches("s3cret", "s3cret"), true);
    assert.equal(secretMatches("s3cret!", "s3cret"), false);
    assert.equal(secretMatches("", "s3cret"), false);
    assert.equal(secretMatches(null, "s3cret"), false);
  });
});

describe("bearerToken", () => {
  it("reads the token from an Authorization header", () => {
    assert.equal(bearerToken("Bearer abc"), "abc");
    assert.equal(bearerToken("bearer   abc "), "abc");
    assert.equal(bearerToken("Basic abc"), null);
    assert.equal(bearerToken(null), null);
  });
});
