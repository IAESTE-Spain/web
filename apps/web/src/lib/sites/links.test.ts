import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { NATIONAL_SITE } from "@iaeste/validators/site";

import { homeSiteOf } from "./links";

const lleida = { committee: { slug: "lleida", name: "IAESTE LC Lleida" } };

describe("homeSiteOf", () => {
  it("is the national site for national documents", () => {
    assert.equal(homeSiteOf({}, ["lleida"]), NATIONAL_SITE);
  });

  it("is the committee's site while it is published", () => {
    assert.equal(homeSiteOf(lleida, ["lleida"]), "lleida");
  });

  it("falls back to the national site for committees without a live site", () => {
    assert.equal(homeSiteOf(lleida, []), NATIONAL_SITE);
    assert.equal(homeSiteOf(lleida, ["madrid"]), NATIONAL_SITE);
  });
});
