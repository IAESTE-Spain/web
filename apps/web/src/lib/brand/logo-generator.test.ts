import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import opentype from "opentype.js";

import type { LogoFonts } from "./logo-generator";
import type { LogoOptions } from "./logo-options";
import {
  layoutLine,
  nameBands,
  pathBox,
  removeNameLine,
} from "./committee-logos";
import { applyCase, drawLogo } from "./logo-generator";
import { logoQuery, parseLogoQuery } from "./logo-options";

const app = path.join(import.meta.dirname, "../../..");
const font = (weight: number) => {
  const file = readFileSync(
    path.join(app, `assets/fonts/jost-latin-${String(weight)}-normal.woff`),
  );
  return opentype.parse(
    file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
  );
};
const fonts: LogoFonts = { 400: font(400), 600: font(600), 700: font(700) };
const base = (layout: string) =>
  readFileSync(path.join(app, `public/brand/spain-${layout}-navy.svg`), "utf8");

const options = (query: string): LogoOptions => {
  const parsed = parseLogoQuery(new URLSearchParams(query));
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.options;
};
const draw = (query: string) => {
  const o = options(query);
  return drawLogo(fonts, base(o.layout), o);
};
const viewBox = (svg: string) => {
  const [x = 0, y = 0, w = 0, h = 0] =
    /viewBox="([^"]+)"/.exec(svg)?.[1]?.split(" ").map(Number) ?? [];
  return { minX: x, minY: y, maxX: x + w, maxY: y + h };
};
/** The name's paths: the ones with a transform, which the artwork has none of. */
const namePaths = (svg: string) =>
  [
    ...svg.matchAll(
      /<path [^>]*transform="translate\(([-\d.]+) 0\)" d="([^"]+)"/g,
    ),
  ].map(([, dx, d]) => {
    const box = pathBox(d ?? "");
    return { ...box, minX: box.minX + Number(dx), maxX: box.maxX + Number(dx) };
  });

describe("parseLogoQuery", () => {
  it("trims the name and drops a leading IAESTE", () => {
    assert.equal(options("name=  IAESTE LC Lleida ").name, "LC Lleida");
  });

  it("rejects an empty, too long or control-character name", () => {
    for (const name of ["", "   ", "x".repeat(41), "LC\u0007Lleida", "a\nb"]) {
      const parsed = parseLogoQuery(new URLSearchParams({ name }));
      assert.equal(parsed.ok, false, JSON.stringify(name));
    }
  });

  it("rejects values outside the lists and ranges", () => {
    for (const query of [
      "name=a&layout=diagonal",
      "name=a&colour=black",
      "name=a&custom=1&size=200",
      "name=a&custom=1&weight=500",
    ]) {
      assert.equal(parseLogoQuery(new URLSearchParams(query)).ok, false, query);
    }
  });

  it("ignores the custom options without custom=1", () => {
    const o = options("name=a&size=140&case=lower&weight=700&line2=b");
    assert.equal(o.custom, false);
    assert.equal(o.size, 100);
    assert.equal(o.case, "capitals");
    assert.equal(o.weight, 400);
    assert.equal(o.line2, "");
  });

  it("reads them with custom=1 and round-trips through logoQuery", () => {
    const o = options("name=a&custom=1&size=140&case=lower&weight=700&line2=b");
    assert.equal(o.size, 140);
    assert.equal(o.weight, 700);
    assert.deepEqual(options(logoQuery(o)), o);
    assert.ok(!logoQuery({ ...o, custom: false }).includes("size"));
  });
});

describe("applyCase", () => {
  it("keeps particles lower case in title case", () => {
    assert.equal(
      applyCase("universitat de lleida", "title"),
      "Universitat de Lleida",
    );
    assert.equal(applyCase("lc lleida", "capitals"), "LC LLEIDA");
  });
});

describe("drawLogo", () => {
  it("keeps every corner of a stem thinner than one unit", () => {
    const line = layoutLine(fonts[400], "I", 0, { fontSize: 10, tracking: 0 });
    const corners = line.glyphs[0]?.d.match(/[ML][^ML]*/g) ?? [];
    assert.equal(new Set(corners.map((c) => c.slice(1))).size, 4);
  });
  it("keeps the emblem and wordmark and adds the name as outlines", () => {
    const official = removeNameLine(base("horizontal"), "horizontal").svg;
    const svg = draw("name=LC Lleida");
    const count = (text: string) => text.match(/<path\b/g)?.length ?? 0;
    assert.equal(count(svg), count(official) + 1);
    assert.ok(svg.startsWith(official.slice(0, 40)));
    assert.ok(!svg.includes("<text"));
    assert.match(svg, /<title>IAESTE LC Lleida<\/title>/);
  });

  it("escapes the title", () => {
    assert.match(
      draw(`name=${encodeURIComponent('A&B <"x">')}`),
      /<title>IAESTE A&amp;B &lt;&quot;x&quot;>/,
    );
  });

  it("keeps a long name within the wordmark's width, on two lines", () => {
    for (const layout of ["horizontal", "vertical"] as const) {
      const lines = namePaths(
        draw(`name=LC Universitat Politècnica de Catalunya&layout=${layout}`),
      );
      assert.equal(lines.length, 2);
      for (const line of lines) {
        assert.ok(line.maxX - line.minX <= nameBands[layout].maxWidth + 0.01);
      }
    }
  });

  it("shrinks a long single word instead of overflowing", () => {
    const [line] = namePaths(draw(`name=${"W".repeat(40)}`));
    assert.ok(
      line && line.maxX - line.minX <= nameBands.horizontal.maxWidth + 0.01,
    );
  });

  it("fits descenders and frames inside the viewBox", () => {
    for (const query of [
      "name=gypsy&custom=1&case=lower&size=140",
      "name=gypsy&custom=1&case=lower&layout=vertical&frame=square",
      "name=gypsy&custom=1&case=lower&position=beside&frame=background",
    ]) {
      const svg = draw(query);
      const box = viewBox(svg);
      for (const ink of namePaths(svg)) {
        assert.ok(ink.maxY <= box.maxY && ink.maxX <= box.maxX, query);
      }
    }
  });

  it("draws a square frame as a filled square", () => {
    const svg = draw("name=LC Lleida&colour=white&frame=square");
    const box = viewBox(svg);
    assert.ok(Math.abs(box.maxX - box.minX - (box.maxY - box.minY)) < 0.02);
    assert.match(svg, /<rect [^>]*fill="#0B3E5B"/);
    assert.ok(!draw("name=LC Lleida").includes("<rect"));
  });
});
