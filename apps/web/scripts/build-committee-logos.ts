/**
 * Writes `public/brand/committees/<slug>-<layout>-<colour>.svg` for every
 * committee in `@iaeste/content-seed`, in IAESTE's official logo format.
 *
 * The official logos set the committee's name in Futura Std Medium, which
 * is licensed for drawing artwork but not for serving from our site. So the
 * font stays out of the repository and the logos are drawn here, with the
 * name as outlines. Get `Futura Std Medium.otf` from IAESTE's digital
 * package (Fonts folder) and run, after adding or renaming a committee:
 *
 *   pnpm --filter @iaeste/web exec tsx scripts/build-committee-logos.ts <font.otf>
 *
 * Before writing anything it redraws «SPAIN» and checks it lands on the
 * official glyphs, so a wrong font or a changed source file fails loudly.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import opentype from "opentype.js";

import { committees } from "@iaeste/content-seed/committees";

import type { Colour, Setting } from "../src/lib/brand/committee-logos";
import {
  calibrate,
  colours,
  committeeSvg,
  layoutLine,
  layouts,
  nameBands,
  nameLine,
  removeNameLine,
} from "../src/lib/brand/committee-logos";

/** How far, in viewBox units, a redrawn glyph may sit from the official one. */
const TOLERANCE = 0.75;

const fontPath = process.argv[2];
if (!fontPath) {
  console.error(
    "Usage: tsx scripts/build-committee-logos.ts <FuturaStd-Medium.otf>",
  );
  process.exit(1);
}
const file = readFileSync(fontPath);
const font = opentype.parse(
  file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
);

const brand = path.join(import.meta.dirname, "../public/brand");
const out = path.join(brand, "committees");
mkdirSync(out, { recursive: true });

for (const layout of layouts) {
  const official = readFileSync(
    path.join(brand, `spain-${layout}-navy.svg`),
    "utf8",
  );
  const { removed } = removeNameLine(official, layout);
  const band = nameBands[layout];
  const setting = calibrate(font, "SPAIN", removed, band.baseline);
  check(layout, setting, removed);

  for (const committee of committees) {
    const text = nameLine(committee.slug, committee.name);
    for (const colour of Object.keys(colours) as Colour[]) {
      const base = readFileSync(
        path.join(brand, `spain-${layout}-${colour}.svg`),
        "utf8",
      );
      const svg = committeeSvg(
        font,
        base,
        layout,
        setting,
        text,
        committee.name,
        colour,
      );
      writeFileSync(
        path.join(out, `${committee.slug}-${layout}-${colour}.svg`),
        svg,
      );
    }
  }
  console.log(
    `${layout}: ${String(committees.length * 2)} logos, ` +
      `size ${setting.fontSize.toFixed(2)}, tracking ${setting.tracking.toFixed(4)} em`,
  );
}

/** Redraws «SPAIN» centred like the official line and compares glyph boxes. */
function check(
  layout: (typeof layouts)[number],
  setting: Setting,
  official: ReturnType<typeof removeNameLine>["removed"],
): void {
  const band = nameBands[layout];
  const line = layoutLine(font, "SPAIN", band.baseline, setting);
  const target = official.toSorted((a, b) => a.minX - b.minX);
  const first = target[0];
  const last = target.at(-1);
  if (!first || !last) throw new Error(`${layout}: no official name line`);
  const dx = (first.minX + last.maxX) / 2 - (line.ink.minX + line.ink.maxX) / 2;
  let worst = 0;
  line.glyphs.forEach(({ box }, i) => {
    const want = target[i];
    if (!want) throw new Error(`${layout}: the official line has fewer glyphs`);
    worst = Math.max(
      worst,
      Math.abs(box.minX + dx - want.minX),
      Math.abs(box.maxX + dx - want.maxX),
      Math.abs(box.minY - want.minY),
      Math.abs(box.maxY - want.maxY),
    );
  });
  if (line.glyphs.length !== target.length || worst > TOLERANCE) {
    throw new Error(
      `${layout}: redrawn «SPAIN» is ${worst.toFixed(2)} units off the official one`,
    );
  }
  console.log(`${layout}: «SPAIN» matches within ${worst.toFixed(2)} units`);
}
