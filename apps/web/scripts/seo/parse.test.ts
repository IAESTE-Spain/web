import assert from "node:assert/strict";
import { describe, it } from "node:test";
import sharp from "sharp";

import {
  hreflangs,
  jpegSize,
  metaContent,
  normalUrl,
  parseHtml,
  parseSitemap,
} from "./parse";

describe("parseHtml", () => {
  it("reads the head tags a page is checked for", () => {
    const head = parseHtml(
      `<!DOCTYPE html><html lang="es"><head><title>Blog · IAESTE España</title>` +
        `<meta name="description" content="Novedades &amp; guías"/>` +
        `<meta property="og:image" content="https://iaeste.test/og/es/blog?v=1"/>` +
        `<link rel="alternate" hrefLang="en" href="https://iaeste.test/en/blog"/>` +
        `<link rel="canonical" href="https://iaeste.test/es/blog"/></head>` +
        `<body><h1>Blog</h1><script type="application/ld+json">{"@type":"NGO"}</script></body></html>`,
    );
    assert.equal(head.lang, "es");
    assert.equal(head.title, "Blog · IAESTE España");
    assert.equal(metaContent(head, "description"), "Novedades & guías");
    assert.equal(
      metaContent(head, "og:image"),
      "https://iaeste.test/og/es/blog?v=1",
    );
    assert.deepEqual(hreflangs(head), { en: "https://iaeste.test/en/blog" });
    assert.deepEqual(head.jsonLd, ['{"@type":"NGO"}']);
    assert.equal(head.h1Count, 1);
  });
});

describe("normalUrl", () => {
  it("spells a bare origin like the home page's URL", () => {
    assert.equal(normalUrl("https://iaeste.test"), "https://iaeste.test/");
    assert.equal(normalUrl("https://iaeste.test/en"), "https://iaeste.test/en");
  });
});

describe("parseSitemap", () => {
  it("reads locations and alternates", () => {
    const [entry] = parseSitemap(
      `<urlset><url><loc>https://iaeste.test/es</loc>` +
        `<xhtml:link rel="alternate" hreflang="en" href="https://iaeste.test/en" />` +
        `<lastmod>2026-09-24</lastmod></url></urlset>`,
    );
    assert.deepEqual(entry, {
      loc: "https://iaeste.test/es",
      alternates: { en: "https://iaeste.test/en" },
      lastmod: "2026-09-24",
    });
  });
});

describe("jpegSize", () => {
  it("reads the dimensions of a JPEG", async () => {
    const jpeg = await sharp({
      create: { width: 1200, height: 630, channels: 3, background: "#0B3D59" },
    })
      .jpeg({ progressive: true })
      .toBuffer();
    assert.deepEqual(jpegSize(new Uint8Array(jpeg)), {
      width: 1200,
      height: 630,
    });
  });

  it("returns null for anything else", () => {
    assert.equal(jpegSize(new Uint8Array([0x89, 0x50, 0x4e, 0x47])), null);
  });
});
