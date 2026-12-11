import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { locales } from "@iaeste/validators/locale";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import { resolvePage } from "./pages";
import { SITE_NAMES } from "./site-name";

describe("resolvePage", () => {
  it("names the national site in the page's language", async () => {
    for (const locale of locales) {
      const page = await resolvePage(
        { locale, route: "/students", params: {} },
        NATIONAL_SITE,
      );
      assert.equal(page?.siteName, SITE_NAMES[locale]);
    }
  });

  it("keeps a committee's own name in every language", async () => {
    for (const locale of locales) {
      const page = await resolvePage(
        { locale, route: "/", params: {} },
        "lleida",
      );
      assert.equal(page?.siteName, "IAESTE LC Lleida");
    }
  });

  it("titles a post with its search title", async () => {
    const page = await resolvePage(
      {
        locale: "es",
        route: "/blog/[slug]",
        params: { slug: "como-funciona-el-intercambio" },
      },
      NATIONAL_SITE,
    );
    assert.equal(page?.title, "Qué es IAESTE y cómo funciona");
  });
});
