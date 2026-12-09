import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  COCON_SITE,
  isCommitteeSite,
  NATIONAL_SITE,
  siteKeyFromHost,
  siteOrigin,
} from "./site";

const national = "https://iaeste.es";

describe("siteKeyFromHost", () => {
  it("serves the national site on the root host and www", () => {
    assert.equal(siteKeyFromHost("iaeste.es", national), NATIONAL_SITE);
    assert.equal(siteKeyFromHost("www.iaeste.es", national), NATIONAL_SITE);
    assert.equal(siteKeyFromHost("IAESTE.ES:443", national), NATIONAL_SITE);
  });

  it("reads a committee from one label below the root", () => {
    assert.equal(siteKeyFromHost("lleida.iaeste.es", national), "lleida");
    assert.equal(siteKeyFromHost("Lleida.iaeste.es.", national), "lleida");
    assert.equal(
      siteKeyFromHost("lleida.localhost:3000", "http://localhost:3000"),
      "lleida",
    );
  });

  it("falls back to the national site for any other host", () => {
    for (const host of [
      null,
      "",
      "localhost:3000",
      "10.0.1.5:3000",
      "iaeste-spain-web",
      "evil.example",
      "iaeste.es.evil.example",
      "a.b.iaeste.es",
      "-bad.iaeste.es",
      "national.iaeste.es",
      "es.iaeste.es",
      "en.iaeste.es",
    ]) {
      assert.equal(siteKeyFromHost(host, national), NATIONAL_SITE, `${host}`);
    }
  });

  it("hangs committees off the root even when the national origin is www", () => {
    assert.equal(
      siteKeyFromHost("lleida.iaeste.es", "https://www.iaeste.es"),
      "lleida",
    );
  });
});

describe("the CoCon site", () => {
  it("lives on its own subdomain and is not a committee", () => {
    assert.equal(siteKeyFromHost("cocon.iaeste.es", national), COCON_SITE);
    assert.equal(siteOrigin(COCON_SITE, national), "https://cocon.iaeste.es");
    assert.equal(isCommitteeSite(COCON_SITE), false);
    assert.equal(isCommitteeSite("lleida"), true);
  });
});

describe("siteOrigin", () => {
  it("returns the national origin without a trailing slash", () => {
    assert.equal(siteOrigin(NATIONAL_SITE, "https://iaeste.es/"), national);
  });

  it("puts committees on a subdomain, keeping scheme and port", () => {
    assert.equal(siteOrigin("lleida", national), "https://lleida.iaeste.es");
    assert.equal(
      siteOrigin("lleida", "https://www.iaeste.es"),
      "https://lleida.iaeste.es",
    );
    assert.equal(
      siteOrigin("lleida", "http://site.localhost:3000"),
      "http://lleida.site.localhost:3000",
    );
  });

  it("round-trips through siteKeyFromHost", () => {
    const origin = siteOrigin("malaga", national);
    assert.equal(siteKeyFromHost(new URL(origin).host, national), "malaga");
  });
});
