import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { NATIONAL_SITE } from "@iaeste/validators/site";

import { crossSiteUrl, homeSiteOf } from "./links";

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

describe("crossSiteUrl", () => {
  const post = { slug: "hola", ...lleida };

  it("is null for a document that lives on the current site", () => {
    assert.equal(
      crossSiteUrl(post, "/blog/[slug]", "es", "lleida", ["lleida"]),
      null,
    );
    assert.equal(crossSiteUrl(post, "/blog/[slug]", "es", "lleida", []), null);
    assert.equal(
      crossSiteUrl({ slug: "x" }, "/blog/[slug]", "es", NATIONAL_SITE, []),
      null,
    );
  });

  it("points at the committee's host from the national site", () => {
    const url = crossSiteUrl(post, "/events/[slug]", "es", NATIONAL_SITE, [
      "lleida",
    ]);
    assert.ok(url?.endsWith("/es/eventos/hola"));
    assert.match(url ?? "", /^https?:\/\/lleida\./);
  });
});
