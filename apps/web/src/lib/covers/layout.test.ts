import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import opentype from "opentype.js";

import type { CoverFace, CoverText, Measure } from "./layout";
import { inside, layoutCover } from "./layout";
import { COVER_LIMITS, coverNetworks, COVERS, LOGO_ASPECT } from "./networks";
import { TEXT_WASH } from "./wash";

const font = (file: string) => {
  const data = readFileSync(path.join(process.cwd(), "assets/fonts", file));
  return opentype.parse(
    data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
  );
};
const fonts: Record<CoverFace, opentype.Font> = {
  light: font("jost-latin-300-normal.woff"),
  italic: font("jost-latin-300-italic.woff"),
  medium: font("jost-latin-500-normal.woff"),
};
const measure: Measure = (text, face, size) =>
  fonts[face].getAdvanceWidth(text, size);

const longest = (max: number) => "W".repeat(max);
const typical: CoverText = {
  title: ["Prácticas remuneradas", "en el extranjero"],
  lead: "Para estudiantes de carreras técnicas",
  meta: "iaeste.es  ·  @iaeste_spain",
  logoAspect: LOGO_ASPECT,
};
const texts: CoverText[] = [
  { title: ["Prácticas"], logoAspect: LOGO_ASPECT },
  typical,
  // Every field at its limit, with a square, a tall and a very wide logo.
  ...[1, 0.3, 8].map((logoAspect) => ({
    title: [longest(COVER_LIMITS.title), longest(COVER_LIMITS.italic)] as [
      string,
      string,
    ],
    lead: longest(COVER_LIMITS.lead),
    meta: `${longest(COVER_LIMITS.host)}  ·  ${longest(COVER_LIMITS.handle)}`,
    logoAspect,
  })),
];

describe("layoutCover", () => {
  for (const network of coverNetworks) {
    it(`keeps logo, text and rule inside ${network}'s safe area`, () => {
      const spec = COVERS[network];
      for (const text of texts) {
        const layout = layoutCover(spec, text, measure);
        const boxes = [
          layout.logo,
          ...layout.lines.map((line) => line.box),
          ...(layout.rule ? [layout.rule] : []),
        ];
        for (const box of boxes) {
          assert.ok(
            inside(box, spec.safe),
            `${JSON.stringify(box)} leaves ${JSON.stringify(spec.safe)}`,
          );
        }
        // The headline never shrinks below a size that reads on a phone.
        assert.ok((layout.lines[0]?.size ?? 0) >= 12);
      }
    });
  }

  it("keeps the headline at its full size when it fits", () => {
    const layout = layoutCover(COVERS.facebook, typical, measure);
    assert.equal(layout.lines[0]?.size, COVERS.facebook.title);
  });
});

const channel = (c: number) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const rgb = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

describe("TEXT_WASH", () => {
  for (const [kind, { colour, alpha, under }] of Object.entries(TEXT_WASH)) {
    it(`keeps white text at 4.5:1 or more on ${kind}`, () => {
      const top = rgb(colour);
      const bottom = rgb(under);
      const [r, g, b] = top.map(
        (c, i) => c * alpha + (bottom[i] ?? 0) * (1 - alpha),
      );
      const luminance =
        0.2126 * channel(r ?? 0) +
        0.7152 * channel(g ?? 0) +
        0.0722 * channel(b ?? 0);
      assert.ok(1.05 / (luminance + 0.05) >= 4.5);
    });
  }
});
