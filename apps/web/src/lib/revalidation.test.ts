import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { revalidationProfile } from "./revalidation";

describe("revalidationProfile", () => {
  it("expires removed content immediately", () => {
    assert.deepEqual(revalidationProfile("unpublish"), { expire: 0 });
    assert.deepEqual(revalidationProfile("delete"), { expire: 0 });
  });

  it("serves stale content while other changes regenerate", () => {
    assert.equal(revalidationProfile("publish"), "max");
    assert.equal(revalidationProfile("change"), "max");
    assert.equal(revalidationProfile(undefined), "max");
  });
});
