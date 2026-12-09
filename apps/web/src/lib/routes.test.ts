import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { locales } from "@iaeste/validators/locale";
import { reservedPageSlugs } from "@iaeste/validators/routes";

import { pathnames } from "@/i18n/routing";
import {
  localizedPath,
  matchPath,
  publicHref,
  routeOfPath,
  staticRoutes,
} from "./routes";
import { legacyPages } from "./seo/legacy-redirects";

describe("localizedPath", () => {
  it("translates paths per locale", () => {
    assert.equal(localizedPath("es", "/"), "/");
    assert.equal(localizedPath("es", "/experiences"), "/experiencias");
    assert.equal(localizedPath("en", "/experiences"), "/en/experiences");
    assert.equal(
      localizedPath("es", "/events/[slug]", { slug: "feria" }),
      "/eventos/feria",
    );
  });

  it("requires every param", () => {
    assert.throws(() => localizedPath("es", "/blog/[slug]"));
  });
});

describe("matchPath", () => {
  it("inverts localizedPath for every static route", () => {
    for (const route of staticRoutes) {
      for (const locale of ["es", "en"] as const) {
        assert.deepEqual(matchPath(localizedPath(locale, route)), {
          locale,
          route,
          params: {},
        });
      }
    }
  });

  it("extracts params", () => {
    assert.deepEqual(matchPath("/en/experiences/ana"), {
      locale: "en",
      route: "/experiences/[slug]",
      params: { slug: "ana" },
    });
  });

  it("reads Spanish paths with and without the prefix", () => {
    for (const path of ["/estudiantes", "/es/estudiantes", "/estudiantes/"]) {
      assert.equal(matchPath(path)?.route, "/students");
      assert.equal(matchPath(path)?.locale, "es");
    }
    for (const path of ["/", "/es"]) {
      assert.deepEqual(matchPath(path), {
        locale: "es",
        route: "/",
        params: {},
      });
    }
  });

  it("rejects paths in the wrong language or unknown", () => {
    assert.notEqual(matchPath("/en/experiencias")?.route, "/experiences");
    assert.equal(matchPath("/fr/experiences"), null);
    assert.equal(matchPath("/no/existe"), null);
    assert.equal(matchPath("/blog/%E0"), null);
  });

  it("reads one unknown segment as a committee page", () => {
    assert.deepEqual(matchPath("/ca/acull-en-practiques"), {
      locale: "ca",
      route: "/[slug]",
      params: { slug: "acull-en-practiques" },
    });
  });
});

describe("reservedPageSlugs", () => {
  it("holds the locales and the old paths that redirect", () => {
    for (const slug of [...locales, ...legacyPages.map(({ old }) => old)]) {
      assert.ok(reservedPageSlugs.has(slug), `${slug} is not reserved`);
    }
  });

  it("holds the first segment of every route in every language", () => {
    const templates = Object.entries(pathnames).flatMap(([route, entry]) => [
      route,
      ...(typeof entry === "string" ? [entry] : Object.values(entry)),
    ]);
    for (const template of templates) {
      const first = template.split("/")[1];
      if (!first || first.startsWith("[")) continue;
      assert.ok(reservedPageSlugs.has(first), `${first} is not reserved`);
    }
  });
});

describe("publicHref", () => {
  it("localises internal routes and keeps the hash", () => {
    assert.equal(publicHref("es", "/students#info"), "/estudiantes#info");
    assert.equal(publicHref("en", "/"), "/en");
  });

  it("leaves external and unknown links alone", () => {
    assert.equal(publicHref("es", "https://iaeste.org"), "https://iaeste.org");
    assert.equal(
      publicHref("es", "mailto:office@iaeste.es"),
      "mailto:office@iaeste.es",
    );
    assert.equal(publicHref("es", "/unknown"), "/unknown");
  });
});

describe("routeOfPath", () => {
  it("reads the route from a public path", () => {
    assert.equal(routeOfPath("/comites"), "/committees");
    assert.equal(routeOfPath("/en/blog/hello"), "/blog/[slug]");
    assert.equal(routeOfPath("/es/comites"), "/committees");
    assert.equal(routeOfPath("/"), "/");
    assert.equal(routeOfPath("/en"), "/");
  });

  it("reads the route from a rendered path with the site segment", () => {
    assert.equal(routeOfPath("/national/es/committees"), "/committees");
    assert.equal(routeOfPath("/lleida/en/blog/hello"), "/blog/[slug]");
    assert.equal(routeOfPath("/national/es"), "/");
  });

  it("tells a committee page from a rendered internal route", () => {
    assert.equal(routeOfPath("/acoge-en-practicas"), "/[slug]");
    assert.equal(routeOfPath("/lleida/es/acoge-en-practicas"), "/[slug]");
    assert.equal(routeOfPath("/lleida/es/about"), "/about");
    assert.equal(routeOfPath("/lleida/es/get-involved"), "/get-involved");
  });

  it("returns null for unknown paths", () => {
    assert.equal(routeOfPath("/no/existe"), null);
    assert.equal(routeOfPath("/national/es/no/existe"), null);
  });
});
