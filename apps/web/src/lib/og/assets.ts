import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

import { OG_IMAGE_SIZE } from "@/lib/seo/metadata";

type Weight = 400 | 600 | 700;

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
  { name: "Geist", file: "geist-sans-latin-400-normal.woff", weight: 400 },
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

const PHOTO_TIMEOUT_MS = 8000;

/**
 * A page's photo, cropped to the card and re-encoded as a JPEG data URI.
 * Satori cannot decode WebP, which is what the CMS serves, and a pre-sized
 * JPEG keeps the final card small. Returns undefined when the photo cannot be
 * fetched or decoded, so the card falls back to the plain background.
 */
export async function loadPhoto(
  url: string,
  size: { width: number; height: number } = OG_IMAGE_SIZE,
): Promise<string | undefined> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(PHOTO_TIMEOUT_MS),
      next: { revalidate: 86_400 },
    });
    if (!response.ok) throw new Error(`status ${String(response.status)}`);
    const jpeg = await sharp(Buffer.from(await response.arrayBuffer()))
      .resize(size.width, size.height, { fit: "cover" })
      .jpeg({ quality: 82 })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch (error) {
    console.error(`Social card photo unavailable: ${url}`, error);
    return undefined;
  }
}
