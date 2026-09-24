import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
  it("allows up to the limit per key within the window", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 10_000 });

    assert.equal(limiter.check("a", 0).allowed, true);
    assert.equal(limiter.check("a", 1_000).allowed, true);
    assert.deepEqual(limiter.check("a", 2_000), {
      allowed: false,
      retryAfterSeconds: 8,
    });
    assert.equal(limiter.check("b", 2_000).allowed, true);
  });

  it("slides: old hits stop counting", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 10_000 });

    limiter.check("a", 0);
    assert.equal(limiter.check("a", 9_999).allowed, false);
    assert.equal(limiter.check("a", 10_000).allowed, true);
  });

  it("prunes stale keys instead of growing without bound", () => {
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: 1_000,
      maxKeys: 2,
    });

    limiter.check("a", 0);
    limiter.check("b", 0);
    limiter.check("c", 5_000);

    // "a" was pruned, so its history is gone.
    assert.equal(limiter.check("a", 5_001).allowed, true);
  });
});
