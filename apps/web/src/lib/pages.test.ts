import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { COCON_SITE, NATIONAL_SITE } from "@iaeste/validators/site";

import { resolvePage, siteEntries } from "./pages";

describe("the CoCon site's home", () => {
  it("is the national CoCon page, canonical on the national site", async () => {
    const [home, page] = await Promise.all([
      resolvePage({ locale: "en", route: "/", params: {} }, COCON_SITE),
      resolvePage({ locale: "en", route: "/cocon", params: {} }, NATIONAL_SITE),
    ]);
    assert.ok(home && page);
    assert.equal(home.title, page.title);
    assert.equal(home.path, "/en");
    assert.deepEqual(home.alternates, { es: "/es", en: "/en", ca: "/ca" });
    assert.equal(home.home, NATIONAL_SITE);
    assert.equal(home.homePath, "/en/cocon");
  });

  it("is the only page of its site", async () => {
    const entries = await siteEntries(COCON_SITE, "en");
    assert.deepEqual(
      entries.map((entry) => entry.path),
      ["/en"],
    );
  });
});
