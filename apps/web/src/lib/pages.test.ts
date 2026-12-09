import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { COCON_SITE, NATIONAL_SITE } from "@iaeste/validators/site";

import { resolvePage, siteEntries } from "./pages";

describe("the CoCon site's home", () => {
  it("is the CoCon page, canonical on that site", async () => {
    const home = await resolvePage(
      { locale: "en", route: "/", params: {} },
      COCON_SITE,
    );
    assert.ok(home);
    assert.equal(home.match.route, "/cocon");
    assert.equal(home.path, "/en");
    assert.deepEqual(home.alternates, { es: "/es", en: "/en", ca: "/ca" });
    assert.equal(home.home, COCON_SITE);
  });

  it("is the only page of its site", async () => {
    const entries = await siteEntries(COCON_SITE, "en");
    assert.deepEqual(
      entries.map((entry) => entry.path),
      ["/en"],
    );
  });

  it("is not a page of the national site", async () => {
    const entries = await siteEntries(NATIONAL_SITE, "en");
    assert.ok(entries.some((entry) => entry.path === "/en/students"));
    assert.ok(!entries.some((entry) => entry.path === "/en/cocon"));
  });
});
