import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isValidSlug, SLUG_MAX_LENGTH, slugify } from "./slugify";

describe("slugify", () => {
  it("drops accents, punctuation and case", () => {
    assert.equal(slugify("¿Qué es IAESTE?"), "que-es-iaeste");
    assert.equal(
      slugify("Seis meses en Múnich: ¡increíble!"),
      "seis-meses-en-munich-increible",
    );
    assert.equal(slugify("Año en España"), "ano-en-espana");
    assert.equal(slugify("L·leida i Girona"), "l-leida-i-girona");
  });

  it("collapses separators and trims hyphens", () => {
    assert.equal(slugify("  --Hola   mundo--  "), "hola-mundo");
  });

  it("caps the length without a trailing hyphen", () => {
    const slug = slugify("palabra ".repeat(40));
    assert.ok(slug.length <= SLUG_MAX_LENGTH);
    assert.ok(isValidSlug(slug));
  });

  it("validates the slug pattern", () => {
    assert.ok(isValidSlug("hola-mundo-2"));
    assert.ok(!isValidSlug("Hola"));
    assert.ok(!isValidSlug("hola--mundo"));
    assert.ok(!isValidSlug("-hola"));
    assert.ok(!isValidSlug(""));
  });
});
