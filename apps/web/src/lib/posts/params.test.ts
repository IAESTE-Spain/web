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

  it("rejects an unknown template and takes any template with nothing filled in", () => {
    assert.equal(parsePostQuery("nope", q("")).ok, false);
    for (const template of [
      "experience",
      "testimonial",
      "offer",
      "event",
      "announcement",
    ]) {
      assert.ok(parsePostQuery(template, q("")).ok, template);
    }
    const r = parsePostQuery("experience", q("slug="));
    assert.ok(
      r.ok && r.template === "experience" && r.query.slug === undefined,
    );
  });

  it("keeps a blank text blank and rejects one past its length", () => {
    const r = parsePostQuery("testimonial", q("quote=&name=Ana"));
    assert.ok(r.ok && r.template === "testimonial");
    assert.equal(r.query.quote, "");
    assert.equal(r.query.name, "Ana");
    assert.equal(
      parsePostQuery("testimonial", q(`quote=${"a".repeat(301)}`)).ok,
      false,
    );
    assert.equal(
      parsePostQuery("offer", q(`discipline=${"a".repeat(91)}`)).ok,
      false,
    );
    assert.equal(
      parsePostQuery("event", q(`handle=${"a".repeat(41)}`)).ok,
      false,
    );
  });

  it("reads the experience layout, headline unless told", () => {
    const layout = (query: string) => {
      const r = parsePostQuery("experience", q(query));
      return r.ok && r.template === "experience" ? r.query.layout : null;
    };
    assert.equal(layout(""), "headline");
    assert.equal(layout("layout=portrait"), "portrait");
    assert.equal(layout("layout=square"), null);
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
    assert.equal(bg("offer", "background=photo"), null);
    assert.equal(bg("experience", "slug=a&background=red"), null);
  });
});
