import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { matchPath } from "../routes";
import { legacyRedirects, servedWithPrefix } from "./legacy-redirects";

describe("legacyRedirects", () => {
  const redirects = legacyRedirects();

  it("points every old URL at an existing page", () => {
    for (const { destination } of redirects) {
      assert.ok(matchPath(destination), `${destination} is not a route`);
    }
  });

  it("covers bare and index.html forms in both languages", () => {
    const sources = new Set(redirects.map((redirect) => redirect.source));
    for (const source of [
      "/index.html",
      "/en/index.html",
      "/sobre-iaeste",
      "/estudiantes/index.html",
      "/en/estudiantes",
      "/en/estudiantes/index.html",
      "/politica-de-proteccion-de-datos",
      "/politica-de-cookies",
      "/en/sus-datos-seguros",
      "/index.php",
      "/contacto/:delegation",
    ]) {
      assert.ok(sources.has(source), `missing ${source}`);
    }
  });

  it("never redirects a URL to itself", () => {
    for (const { source, destination } of redirects) {
      assert.notEqual(source, destination);
    }
    assert.ok(!redirects.some((redirect) => redirect.source === "/en/faq"));
  });

  it("leaves current pages alone and serves their /es form in place", () => {
    const sources = new Set(redirects.map((redirect) => redirect.source));
    assert.deepEqual([...servedWithPrefix].sort(), [
      "/es/contacto",
      "/es/empresas",
      "/es/estudiantes",
      "/es/experiencias",
      "/es/faq",
      "/es/universidades",
    ]);
    for (const path of servedWithPrefix) {
      assert.ok(!sources.has(path.slice("/es".length)), path);
    }
  });

  it("uses 301", () => {
    assert.deepEqual(
      new Set(redirects.map((redirect) => redirect.statusCode as number)),
      new Set([301]),
    );
  });
});
