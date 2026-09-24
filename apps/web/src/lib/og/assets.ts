import { readFile } from "node:fs/promises";
import path from "node:path";

type Weight = 600 | 700;

interface OgFont {
  name: string;
  data: Buffer;
  weight: Weight;
  style: "normal";
}

/**
 * Satori needs TTF, OTF or WOFF (not WOFF2), so the social cards read the
 * same faces from `assets/fonts` instead of next/font.
 */
const FONT_FILES: { name: string; file: string; weight: Weight }[] = [
  { name: "Geist", file: "geist-sans-latin-600-normal.woff", weight: 600 },
  { name: "Geist", file: "geist-sans-latin-700-normal.woff", weight: 700 },
];

let fonts: Promise<OgFont[]> | undefined;
let emblem: Promise<string> | undefined;

export function loadOgFonts(): Promise<OgFont[]> {
  fonts ??= Promise.all(
    FONT_FILES.map(async ({ name, file, weight }) => ({
      name,
      weight,
      style: "normal" as const,
      // Read from disk rather than import: the bundler has no loader for
      // .woff, and `outputFileTracingIncludes` ships these files.
      data: await readFile(path.join(process.cwd(), "assets/fonts", file)),
    })),
  );
  return fonts;
}

/** The white IAESTE emblem as a data URI. */
export function loadEmblem(): Promise<string> {
  emblem ??= readFile(
    path.join(process.cwd(), "public/brand/emblem-white.svg"),
  ).then((svg) => `data:image/svg+xml;base64,${svg.toString("base64")}`);
  return emblem;
}
