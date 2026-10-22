import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

import type { SiteKey } from "@iaeste/validators/site";

import { OG_IMAGE_SIZE } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/site";

type Weight = 300 | 400 | 500 | 600 | 700;
type Style = "normal" | "italic";

interface OgFont {
  name: string;
  data: Buffer;
  weight: Weight;
  style: Style;
}

/**
 * Satori needs TTF, OTF or WOFF (not WOFF2), so the social cards read the
 * same faces from `assets/fonts` instead of next/font.
 */
const FONT_FILES: {
  name: string;
  file: string;
  weight: Weight;
  style?: Style;
}[] = [
  { name: "Jost", file: "jost-latin-300-normal.woff", weight: 300 },
  {
    name: "Jost",
    file: "jost-latin-300-italic.woff",
    weight: 300,
    style: "italic",
  },
  { name: "Jost", file: "jost-latin-400-normal.woff", weight: 400 },
  {
    name: "Jost",
    file: "jost-latin-400-italic.woff",
    weight: 400,
    style: "italic",
  },
  { name: "Jost", file: "jost-latin-500-normal.woff", weight: 500 },
  { name: "Jost", file: "jost-latin-600-normal.woff", weight: 600 },
  { name: "Jost", file: "jost-latin-700-normal.woff", weight: 700 },
];

let fonts: Promise<OgFont[]> | undefined;
const emblems: Partial<Record<"white" | "navy", Promise<string>>> = {};

export function loadOgFonts(): Promise<OgFont[]> {
  fonts ??= Promise.all(
    FONT_FILES.map(async ({ name, file, weight, style = "normal" }) => ({
      name,
      weight,
      style,
      // Read from disk rather than import: the bundler has no loader for
      // .woff, and `outputFileTracingIncludes` ships these files.
      data: await readFile(path.join(process.cwd(), "assets/fonts", file)),
    })),
  );
  return fonts;
}

/** The IAESTE emblem as a data URI, white unless asked for navy. */
export function loadEmblem(tone: "white" | "navy" = "white"): Promise<string> {
  emblems[tone] ??= readFile(
    path.join(process.cwd(), `public/brand/emblem-${tone}.svg`),
  ).then((svg) => `data:image/svg+xml;base64,${svg.toString("base64")}`);
  return emblems[tone];
}

const PHOTO_TIMEOUT_MS = 8000;
/** Far above any photo the site or the CMS serves, so only a broken one trips it. */
const MAX_PHOTO_BYTES = 25 * 1024 * 1024;
const MAX_PHOTO_PIXELS = 50_000_000;

const PUBLIC_DIR = path.join(process.cwd(), "public");

/**
 * The bytes of a photo the site serves from `public/` itself, or undefined
 * for anything else. Reading the file beats fetching it from the site's own
 * origin, which the server cannot always reach (in development the origin's
 * port is often not the one the server listens on).
 */
async function readPublicPhoto(src: string): Promise<Buffer | undefined> {
  if (!src.startsWith("/")) return undefined;
  const file = path.join(
    PUBLIC_DIR,
    decodeURIComponent(src.split("?")[0] ?? ""),
  );
  if (!file.startsWith(`${PUBLIC_DIR}${path.sep}`)) return undefined;
  return readFile(file).catch(() => undefined);
}

async function fetchPhoto(url: string): Promise<Buffer> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(PHOTO_TIMEOUT_MS),
    next: { revalidate: 86_400 },
  });
  if (!response.ok) throw new Error(`status ${String(response.status)}`);
  if (Number(response.headers.get("content-length")) > MAX_PHOTO_BYTES) {
    await response.body?.cancel();
    throw new Error("photo too large");
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > MAX_PHOTO_BYTES) throw new Error("photo too large");
  return bytes;
}

/**
 * A page's photo, cropped to the card and re-encoded as a JPEG data URI.
 * `src` is a media URL, or a path on `site`. `mono` drops the colour. Satori cannot decode WebP, which
 * is what the CMS serves, and a pre-sized JPEG keeps the final card small.
 * Returns undefined when the photo cannot be loaded or decoded, so the card
 * falls back to the plain background.
 */
export async function loadPhoto(
  src: string,
  site: SiteKey,
  size: { width: number; height: number } = OG_IMAGE_SIZE,
  mono = false,
): Promise<string | undefined> {
  const url = absoluteUrl(src, site);
  try {
    const bytes = (await readPublicPhoto(src)) ?? (await fetchPhoto(url));
    let image = sharp(bytes, { limitInputPixels: MAX_PHOTO_PIXELS }).resize(
      size.width,
      size.height,
      { fit: "cover" },
    );
    if (mono) image = image.grayscale();
    const jpeg = await image.jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch (error) {
    console.error(`Social card photo unavailable: ${url}`, error);
    return undefined;
  }
}
