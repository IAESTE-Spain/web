/**
 * Committee logos in IAESTE's official format, built from the official
 * IAESTE Spain artwork in `public/brand`: everything but the «SPAIN» line is
 * kept as drawn, and the committee's name takes its place in the same
 * typeface, size, tracking and baseline. `scripts/build-committee-logos.ts`
 * runs it.
 */
import type { Font, PathCommand } from "opentype.js";

export type Layout = "horizontal" | "vertical";

export const layouts: Layout[] = ["horizontal", "vertical"];

export const colours = { navy: "#0B3E5B", white: "#FFFFFF" } as const;
export type Colour = keyof typeof colours;

/**
 * Where the name line sits in each official file, in its viewBox units.
 * Every path whose top is below `bandTop` belongs to the name; `maxWidth` is
 * the width of the IAESTE wordmark, which a name never exceeds.
 */
export const nameBands: Record<
  Layout,
  { bandTop: number; centerX: number; baseline: number; maxWidth: number }
> = {
  horizontal: {
    bandTop: 85,
    centerX: 286.35,
    baseline: 115.8,
    maxWidth: 282.9,
  },
  vertical: { bandTop: 232, centerX: 91.15, baseline: 254, maxWidth: 184.3 },
};

/** Names whose logo line isn't simply the name without «IAESTE». */
const lineOverrides: Record<string, string> = {};

/**
 * The line under the wordmark: «IAESTE LC Lleida» becomes «LC LLEIDA».
 * The official artwork sets this line in capitals, so the logo does too.
 */
export function nameLine(slug: string, name: string): string {
  const line = lineOverrides[slug] ?? name.replace(/^IAESTE\s+/i, "");
  return line.toLocaleUpperCase("es");
}

export interface Box {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

/**
 * The box around a path's points, control points included. Good enough to
 * tell glyphs apart and compare two drawings made the same way.
 */
export function pathBox(d: string): Box {
  const numbers = (d.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) ?? []).map(Number);
  const xs = numbers.filter((_, i) => i % 2 === 0);
  const ys = numbers.filter((_, i) => i % 2 === 1);
  return {
    minX: Math.min(...xs),
    minY: Math.min(...ys),
    maxX: Math.max(...xs),
    maxY: Math.max(...ys),
  };
}

const PATH = /<path\b[^>]*\bd="([^"]+)"[^>]*\/?>/g;

/** The official SVG without its name line, and the boxes of the glyphs removed. */
export function removeNameLine(
  svg: string,
  layout: Layout,
): { svg: string; removed: Box[] } {
  const { bandTop } = nameBands[layout];
  const removed: Box[] = [];
  const kept = svg.replace(PATH, (tag, d: string) => {
    if (tag.includes("clip-rule") && !tag.includes("fill=")) return tag;
    const box = pathBox(d);
    if (box.minY < bandTop) return tag;
    removed.push(box);
    return "";
  });
  return { svg: kept, removed };
}

export interface Setting {
  /** Font size whose cap height matches the official line. */
  fontSize: number;
  /** Extra space between letters, as a fraction of the font size. */
  tracking: number;
}

export interface Line {
  /** One path per glyph, in viewBox units. */
  glyphs: { d: string; box: Box }[];
  ink: Box;
}

const coord = (n: number) => String(Math.round(n * 1000) / 1000);

/**
 * opentype.js 2.0.0's own `toPathData` prints a coordinate a hair off a whole
 * number as NaN (its rounding builds "5e-14e+3"), and its optimiser drops a
 * closing corner within 1 unit of the start, which turns a thin stem (an I at
 * small sizes) into a triangle.
 */
function pathData(commands: PathCommand[]): string {
  return commands
    .map((cmd) => {
      switch (cmd.type) {
        case "M":
        case "L":
          return `${cmd.type}${coord(cmd.x)} ${coord(cmd.y)}`;
        case "Q":
          return `Q${[cmd.x1, cmd.y1, cmd.x, cmd.y].map(coord).join(" ")}`;
        case "C":
          return `C${[cmd.x1, cmd.y1, cmd.x2, cmd.y2, cmd.x, cmd.y].map(coord).join(" ")}`;
        case "Z":
          return "Z";
      }
    })
    .join("");
}

/** Lays `text` out from x = 0 on `baseline`, with kerning and tracking. */
export function layoutLine(
  font: Font,
  text: string,
  baseline: number,
  { fontSize, tracking }: Setting,
): Line {
  const scale = fontSize / font.unitsPerEm;
  const glyphs: Line["glyphs"] = [];
  let x = 0;
  const run = font.stringToGlyphs(text);
  run.forEach((glyph, i) => {
    const d = pathData(glyph.getPath(x, baseline, fontSize).commands);
    if (d) glyphs.push({ d, box: pathBox(d) });
    const next = run[i + 1];
    const kerning = next ? font.getKerningValue(glyph, next) : 0;
    x += ((glyph.advanceWidth ?? 0) + kerning) * scale + tracking * fontSize;
  });
  const boxes = glyphs.map((g) => g.box);
  return {
    glyphs,
    ink: {
      minX: Math.min(...boxes.map((b) => b.minX)),
      minY: Math.min(...boxes.map((b) => b.minY)),
      maxX: Math.max(...boxes.map((b) => b.maxX)),
      maxY: Math.max(...boxes.map((b) => b.maxY)),
    },
  };
}

/**
 * The setting that reproduces the official line: the size from the height
 * of its «I», the tracking from the width of the whole word.
 */
export function calibrate(
  font: Font,
  officialText: string,
  official: Box[],
  baseline: number,
): Setting {
  const target = official.toSorted((a, b) => a.minX - b.minX);
  const letterI = target[officialText.indexOf("I")];
  const first = target[0];
  const last = target.at(-1);
  if (!letterI || !first || !last) {
    throw new Error(
      `The official line doesn't have the glyphs of «${officialText}»`,
    );
  }
  const capHeight = letterI.maxY - letterI.minY;
  const unit = layoutLine(font, "I", baseline, { fontSize: 100, tracking: 0 });
  const fontSize = (100 * capHeight) / (unit.ink.maxY - unit.ink.minY);
  const plain = layoutLine(font, officialText, baseline, {
    fontSize,
    tracking: 0,
  });
  const width = last.maxX - first.minX;
  const gaps = officialText.length - 1;
  const tracking =
    (width - (plain.ink.maxX - plain.ink.minX)) / gaps / fontSize;
  return { fontSize, tracking };
}

/**
 * The SVG for one committee: the official artwork without its name line,
 * plus `text` centred under the wordmark, shrunk if it would be wider.
 */
export function committeeSvg(
  font: Font,
  base: string,
  layout: Layout,
  setting: Setting,
  text: string,
  title: string,
  colour: Colour,
): string {
  const band = nameBands[layout];
  let line = layoutLine(font, text, band.baseline, setting);
  const width = line.ink.maxX - line.ink.minX;
  if (width > band.maxWidth) {
    const fontSize = (setting.fontSize * band.maxWidth) / width;
    line = layoutLine(font, text, band.baseline, { ...setting, fontSize });
  }
  const dx = band.centerX - (line.ink.minX + line.ink.maxX) / 2;
  const fill = colours[colour];
  const paths = line.glyphs
    .map((g) => `<path fill="${fill}" d="${g.d}"/>`)
    .join("");
  return removeNameLine(base, layout)
    .svg.replace(/<title>[^<]*<\/title>/, `<title>${escapeXml(title)}</title>`)
    .replace(
      "</svg>",
      `<g transform="translate(${dx.toFixed(3)} 0)">${paths}</g></svg>`,
    );
}

export function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}
