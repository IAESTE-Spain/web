import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { markdownPath, markdownRewrite, prefersMarkdown } from "./negotiate";

describe("prefersMarkdown", () => {
  it("is false without an Accept header", () => {
    assert.equal(prefersMarkdown(null), false);
    assert.equal(prefersMarkdown(""), false);
  });

  it("is false for browsers and wildcards", () => {
    assert.equal(
      prefersMarkdown(
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      ),
      false,
    );
    assert.equal(prefersMarkdown("*/*"), false);
  });

  it("is true when markdown is requested", () => {
    assert.equal(prefersMarkdown("text/markdown"), true);
    assert.equal(prefersMarkdown("text/markdown, text/html;q=0.8"), true);
    assert.equal(prefersMarkdown("text/markdown;q=0.9, */*;q=0.1"), true);
  });

  it("lets HTML win when it has a higher quality", () => {
    assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false);
    assert.equal(prefersMarkdown("text/markdown;q=0"), false);
  });

  it("breaks ties in favour of the explicitly named markdown", () => {
    assert.equal(prefersMarkdown("text/html, text/markdown"), true);
  });
});

describe("markdownRewrite", () => {
  it("rewrites .md URLs of pages", () => {
    for (const path of ["/experiencias/ana.md", "/es/experiencias/ana.md"]) {
      assert.equal(markdownRewrite(path, null), "/md/es/experiencias/ana");
    }
    assert.equal(markdownRewrite("/en.md", null), "/md/en");
    assert.equal(markdownRewrite("/index.md", null), "/md/es");
    assert.equal(markdownRewrite("/es/index.md", null), "/md/es");
  });

  it("rewrites pages requested with Accept: text/markdown", () => {
    assert.equal(
      markdownRewrite("/estudiantes", "text/markdown"),
      "/md/es/estudiantes",
    );
    assert.equal(markdownRewrite("/", "text/markdown"), "/md/es");
    assert.equal(markdownRewrite("/en/", "text/markdown"), "/md/en");
  });

  it("leaves HTML requests alone", () => {
    assert.equal(markdownRewrite("/estudiantes", "text/html"), null);
    assert.equal(markdownRewrite("/", "text/html"), null);
  });
});

describe("markdownPath", () => {
  it("names a URL that markdownRewrite reads back", () => {
    assert.equal(markdownPath("/"), "/index.md");
    assert.equal(markdownPath("/blog"), "/blog.md");
    assert.equal(markdownRewrite(markdownPath("/"), null), "/md/es");
  });
});
