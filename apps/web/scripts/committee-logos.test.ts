import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

import { committees } from "@iaeste/content-seed/committees";

import type { Colour, Layout } from "../src/lib/brand/committee-logos";
import {
  colours,
  layouts,
  nameBands,
  nameLine,
  pathBox,
  removeNameLine,
} from "../src/lib/brand/committee-logos";

const brand = path.join(import.meta.dirname, "../public/brand");
const official = (layout: Layout, colour: Colour = "navy") =>
  readFileSync(path.join(brand, `spain-${layout}-${colour}.svg`), "utf8");

describe("nameLine", () => {
  it("drops the IAESTE prefix and sets the rest in capitals", () => {
    assert.equal(nameLine("lleida", "IAESTE LC Lleida"), "LC LLEIDA");
    assert.equal(nameLine("zaragoza", "IAESTE Aragón"), "ARAGÓN");
  });
});

describe("pathBox", () => {
  it("bounds absolute path coordinates", () => {
    assert.deepEqual(pathBox("M 1 2 L 10 -3 C 4 5 6 7 8 9 Z"), {
      minX: 1,
      minY: -3,
      maxX: 10,
      maxY: 9,
    });
  });
});

describe("removeNameLine", () => {
  for (const layout of layouts) {
    it(`takes exactly the five «SPAIN» glyphs out of the ${layout} logo`, () => {
      const svg = official(layout);
      const { svg: rest, removed } = removeNameLine(svg, layout);
      assert.equal(removed.length, 5);
      for (const box of removed) {
        assert.ok(box.minY >= nameBands[layout].bandTop);
        assert.ok(box.maxY <= nameBands[layout].baseline + 1.5);
      }
      const count = (text: string) => text.match(/<path\b/g)?.length ?? 0;
      assert.equal(count(svg) - count(rest), 5);
    });
  }
});

describe("committee logo files", () => {
  it("exist for every committee, layout and colour", () => {
    const missing = committees.flatMap((committee) =>
      layouts.flatMap((layout) =>
        (Object.keys(colours) as Colour[])
          .map((colour) => `${committee.slug}-${layout}-${colour}.svg`)
          .filter((file) => !existsSync(path.join(brand, "committees", file))),
      ),
    );
    assert.deepEqual(missing, [], "run scripts/build-committee-logos.ts");
  });
});
