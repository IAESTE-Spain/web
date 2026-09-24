import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createToken, hashToken, isTokenShaped, secretsMatch } from "./tokens";

describe("tokens", () => {
  it("creates distinct URL-safe tokens that pass the shape check", () => {
    const a = createToken();
    const b = createToken();

    assert.notEqual(a, b);
    assert.ok(isTokenShaped(a));
    assert.equal(encodeURIComponent(a), a);
  });

  it("rejects values that are not tokens", () => {
    for (const value of ["", "short", `${"a".repeat(42)}=`, "a".repeat(44)]) {
      assert.equal(isTokenShaped(value), false, value);
    }
  });

  it("hashes deterministically without revealing the token", () => {
    const token = createToken();

    assert.equal(hashToken(token), hashToken(token));
    assert.match(hashToken(token), /^[0-9a-f]{64}$/);
    assert.notEqual(hashToken(token), token);
  });

  it("compares secrets of any length", () => {
    assert.equal(secretsMatch("same-secret", "same-secret"), true);
    assert.equal(secretsMatch("same-secret", "same-secreT"), false);
    assert.equal(secretsMatch("", "same-secret"), false);
    assert.equal(secretsMatch("same-secret-but-longer", "same-secret"), false);
  });
});
