import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  localizedPath,
  matchPath,
  publicHref,
  routeOfPath,
  staticRoutes,
} from "./routes";

describe("localizedPath", () => {
  it("translates paths per locale", () => {
    assert.equal(localizedPath("es", "/"), "/es");
    assert.equal(localizedPath("es", "/experiences"), "/es/experiencias");
    assert.equal(localizedPath("en", "/experiences"), "/en/experiences");
    assert.equal(
      localizedPath("es", "/events/[slug]", { slug: "feria" }),
      "/es/eventos/feria",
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

  it("rejects paths in the wrong language or unknown", () => {
    assert.equal(matchPath("/en/experiencias"), null);
    assert.equal(matchPath("/fr/experiences"), null);
    assert.equal(matchPath("/es/no/existe"), null);
  });
});

describe("publicHref", () => {
  it("localises internal routes and keeps the hash", () => {
    assert.equal(publicHref("es", "/students#info"), "/es/estudiantes#info");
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
    assert.equal(routeOfPath("/es/comites"), "/committees");
    assert.equal(routeOfPath("/en/blog/hello"), "/blog/[slug]");
    assert.equal(routeOfPath("/es"), "/");
  });

  it("reads the route from a rendered path with the site segment", () => {
    assert.equal(routeOfPath("/national/es/committees"), "/committees");
    assert.equal(routeOfPath("/lleida/en/blog/hello"), "/blog/[slug]");
    assert.equal(routeOfPath("/national/es"), "/");
  });

  it("returns null for unknown paths", () => {
    assert.equal(routeOfPath("/es/no-existe"), null);
    assert.equal(routeOfPath("/national/es/no-existe"), null);
    assert.equal(routeOfPath("/"), null);
  });
});
