/**
 * Draws a committee logo from the official IAESTE Spain artwork: the
 * «SPAIN» line comes out and the name goes in, set in Geist as outlines so
 * the file needs no font. The standard setting matches the official line's
 * cap height and tracking; the custom options scale from there.
 */
import type { Font } from "opentype.js";

import type { Box, Layout } from "./committee-logos";
import type { LogoCase, LogoOptions, LogoWeight } from "./logo-options";
import {
  calibrate,
  colours,
  escapeXml,
  layoutLine,
  nameBands,
  removeNameLine,
} from "./committee-logos";

export type LogoFonts = Record<LogoWeight, Font>;

/** The IAESTE wordmark and the artwork without the name, in viewBox units. */
const artwork: Record<
  Layout,
  { right: number; capTop: number; baseline: number; bottom: number }
> = {
  horizontal: { right: 429.26, capTop: 12.7, baseline: 76.15, bottom: 128.14 },
  vertical: { right: 184.26, capTop: 184.71, baseline: 226.09, bottom: 226.09 },
};

/** Baseline to baseline when the name takes two lines, in font sizes. */
const LEADING = 1.2;
/** A single line that would shrink below this is split in two. */
const SPLIT_BELOW = 0.78;
/** Capitals keep the official tracking; other cases look airy with it. */
const LOWERCASE_TRACKING = 0.05;
/** The emblem–wordmark gap, as a fraction of the wordmark's cap height. */
const BESIDE_GAP = 0.39;
/** The background frame's margin, as a fraction of the wordmark's cap height. */
const FRAME_PADDING = 0.6;
/** How much of a square avatar's circle the logo's diagonal takes. */
const SQUARE_FILL = 0.88;

/** Words title case leaves in lower case after the first, as in «Universitat de Lleida». */
const particles = new Set([
  "a",
  "al",
  "de",
  "del",
  "el",
  "els",
  "en",
  "i",
  "la",
  "las",
  "les",
  "los",
  "o",
  "y",
]);

export function applyCase(text: string, letterCase: LogoCase): string {
  switch (letterCase) {
    case "capitals":
      return text.toLocaleUpperCase("es");
    case "lower":
      return text.toLocaleLowerCase("es");
    case "title":
      return text
        .split(" ")
        .map((word, i) =>
          i > 0 && particles.has(word.toLocaleLowerCase("es"))
            ? word.toLocaleLowerCase("es")
            : word.charAt(0).toLocaleUpperCase("es") + word.slice(1),
        )
        .join(" ");
    case "typed":
      return text;
  }
}

/** The word break that makes the longer of two lines shortest. */
function balancedSplit(
  text: string,
  width: (line: string) => number,
): string[] | null {
  const words = text.split(/\s+/);
  let best: { lines: string[]; width: number } | null = null;
  for (let i = 1; i < words.length; i++) {
    const lines = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const widest = Math.max(...lines.map(width));
    if (!best || widest < best.width) best = { lines, width: widest };
  }
  return best?.lines ?? null;
}

function union(boxes: Box[]): Box {
  const finite = boxes.filter((b) => Number.isFinite(b.minX));
  return {
    minX: Math.min(...finite.map((b) => b.minX)),
    minY: Math.min(...finite.map((b) => b.minY)),
    maxX: Math.max(...finite.map((b) => b.maxX)),
    maxY: Math.max(...finite.map((b) => b.maxY)),
  };
}

const round = (n: number) => Math.round(n * 100) / 100;

/** The SVG for `options`, drawn on `baseSvg` (an official `spain-*.svg`). */
export function drawLogo(
  fonts: LogoFonts,
  baseSvg: string,
  options: LogoOptions,
): string {
  const { layout } = options;
  const band = nameBands[layout];
  const mark = artwork[layout];
  const { svg, removed } = removeNameLine(baseSvg, layout);
  const official = calibrate(fonts[400], "SPAIN", removed, band.baseline);
  const font = fonts[options.weight];
  const capRatio = (font.tables.os2?.sCapHeight ?? 700) / font.unitsPerEm;

  const tracking =
    ((options.case === "capitals" ? official.tracking : LOWERCASE_TRACKING) *
      options.tracking) /
    100;
  let fontSize = (official.fontSize * options.size) / 100;
  const width = (text: string) => {
    const { ink } = layoutLine(font, text, 0, { fontSize, tracking });
    return Number.isFinite(ink.minX) ? ink.maxX - ink.minX : 0;
  };

  const name = applyCase(options.name, options.case);
  const second = applyCase(options.line2, options.case);
  let lines = second ? [name, second] : [name];
  let fit = Math.min(1, band.maxWidth / Math.max(...lines.map(width)));
  if (!second && fit < SPLIT_BELOW) {
    const split = balancedSplit(name, width);
    const splitFit = split
      ? Math.min(1, band.maxWidth / Math.max(...split.map(width)))
      : 0;
    if (split && splitFit > fit) {
      lines = split;
      fit = splitFit;
    }
  }
  fontSize *= fit;

  const capHeight = capRatio * fontSize;
  const blockHeight = capHeight + (lines.length - 1) * LEADING * fontSize;
  const markCap = mark.baseline - mark.capTop;
  const beside = options.position === "beside";
  // The name's cap top stays where the official line's is, whatever its size.
  const capTop = beside
    ? mark.capTop + (markCap - blockHeight) / 2
    : band.baseline - capRatio * official.fontSize;
  const left = mark.right + BESIDE_GAP * markCap;

  const fill = colours[options.colour];
  const drawn = lines.map((text, i) => {
    const baseline = capTop + capHeight + i * LEADING * fontSize;
    const line = layoutLine(font, text, baseline, { fontSize, tracking });
    const dx = beside
      ? left - line.ink.minX
      : band.centerX - (line.ink.minX + line.ink.maxX) / 2;
    const ink = {
      ...line.ink,
      minX: line.ink.minX + dx,
      maxX: line.ink.maxX + dx,
    };
    const d = line.glyphs.map((g) => g.d).join("");
    return {
      ink,
      path: d
        ? `<path fill="${fill}" transform="translate(${round(dx)} 0)" d="${d}"/>`
        : "",
    };
  });

  const viewBox = /viewBox="0 0 ([\d.]+) [\d.]+"/.exec(svg);
  const art: Box = {
    minX: 0,
    minY: 0,
    maxX: Number(viewBox?.[1] ?? mark.right),
    maxY: mark.bottom,
  };
  let box = union([art, ...drawn.map((l) => l.ink)]);
  if (options.frame === "background") {
    const pad = FRAME_PADDING * markCap;
    box = {
      minX: box.minX - pad,
      minY: box.minY - pad,
      maxX: box.maxX + pad,
      maxY: box.maxY + pad,
    };
  } else if (options.frame === "square") {
    const half =
      Math.hypot(box.maxX - box.minX, box.maxY - box.minY) / SQUARE_FILL / 2;
    const cx = (box.minX + box.maxX) / 2;
    const cy = (box.minY + box.maxY) / 2;
    box = {
      minX: cx - half,
      minY: cy - half,
      maxX: cx + half,
      maxY: cy + half,
    };
  }
  // Rounded outwards, so no ink is cut off.
  const x = Math.floor(box.minX * 100) / 100;
  const y = Math.floor(box.minY * 100) / 100;
  const w = Math.ceil((box.maxX - x) * 100) / 100;
  const h = Math.ceil((box.maxY - y) * 100) / 100;
  const rect =
    options.frame === "none"
      ? ""
      : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${
          options.colour === "navy" ? colours.white : colours.navy
        }"/>`;
  const title = escapeXml(
    ["IAESTE", options.name, options.line2].join(" ").trim(),
  );

  return svg
    .replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${w} ${h}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>${rect}`)
    .replace("</svg>", `${drawn.map((l) => l.path).join("")}</svg>`);
}
