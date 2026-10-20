import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { parsePostQuery } from "./params";

const q = (s: string) => new URLSearchParams(s);

describe("parsePostQuery", () => {
  it("defaults the format to feed and trims strings", () => {
    const r = parsePostQuery("experience", q("slug=%20ana%20"));
    assert.ok(r.ok && r.template === "experience");
    assert.equal(r.query.format, "feed");
    assert.equal(r.query.slug, "ana");
    assert.equal(r.query.download, false);
  });

  it("reads download=1 and the story format", () => {
    const r = parsePostQuery("event", q("slug=a&format=story&download=1"));
    assert.ok(r.ok && r.query.download && r.query.format === "story");
  });

  it("rejects an unknown template and a missing slug", () => {
    assert.equal(parsePostQuery("nope", q("")).ok, false);
    assert.equal(parsePostQuery("experience", q("slug=")).ok, false);
  });

  it("accepts a typed testimonial and rejects a long quote", () => {
    assert.ok(parsePostQuery("testimonial", q("quote=Hola&name=Ana")).ok);
    assert.ok(parsePostQuery("testimonial", q("slug=ana")).ok);
    assert.equal(parsePostQuery("testimonial", q("quote=Hola")).ok, false);
    assert.equal(
      parsePostQuery("testimonial", q(`quote=${"a".repeat(301)}&name=Ana`)).ok,
      false,
    );
  });

  it("defaults the background per template and rejects one it lacks", () => {
    const bg = (template: string, query: string) => {
      const r = parsePostQuery(template, q(query));
      return r.ok ? r.query.background : null;
    };
    assert.equal(bg("experience", "slug=a"), "photo");
    assert.equal(bg("testimonial", "slug=a"), "navy");
    assert.equal(bg("event", "slug=a&background=upload"), "upload");
    assert.equal(bg("testimonial", "slug=a&background=photo"), null);
    assert.equal(bg("offer", "discipline=x&country=DE&background=photo"), null);
    assert.equal(bg("experience", "slug=a&background=red"), null);
  });

  it("validates offers", () => {
    const ok = parsePostQuery(
      "offer",
      q("discipline=Chemistry&country=DE&deadline=2026-11-15"),
    );
    assert.ok(
      ok.ok && ok.template === "offer" && ok.query.background === "blue",
    );
    const base = "discipline=Chemistry";
    assert.equal(parsePostQuery("offer", q(`${base}&country=de`)).ok, false);
    assert.equal(parsePostQuery("offer", q(`${base}&country=DEU`)).ok, false);
    assert.equal(parsePostQuery("offer", q("country=DE")).ok, false);
    assert.equal(
      parsePostQuery("offer", q(`${base}&country=DE&deadline=15-11`)).ok,
      false,
    );
    assert.equal(
      parsePostQuery("offer", q(`discipline=${"a".repeat(91)}&country=DE`)).ok,
      false,
    );
  });
});
