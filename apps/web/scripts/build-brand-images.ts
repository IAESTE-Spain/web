/**
 * Writes the brand guide's downloadable images to `public/brand/files`, with
 * their 720 px previews in `previews/`:
 *
 * - `iaeste-photo-navy.jpg`: `iaeste-photo.jpg` mapped onto the navy palette,
 *   a background for white text.
 * - `cover-linkedin.jpg`, `cover-facebook.jpg`, `cover-youtube.jpg`: profile
 *   covers for a committee's pages, each keeping logo and text inside the
 *   area every device shows.
 *
 * Text is drawn as Geist outlines, so the result does not depend on the
 * fonts installed. Run after changing the photo, the logo or the copy:
 *
 *   pnpm --filter @iaeste/web exec tsx scripts/build-brand-images.ts
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Font } from "opentype.js";
import type { Sharp } from "sharp";
import opentype from "opentype.js";
import sharp from "sharp";

import { layoutLine } from "../src/lib/brand/committee-logos";

const web = path.join(import.meta.dirname, "..");
const files = path.join(web, "public/brand/files");
const previews = path.join(files, "previews");

const colours = {
  night: "#00182A",
  navy: "#0B3D59",
  blue: "#1A84D7",
  sky: "#6AB3ED",
  white: "#FFFFFF",
} as const;

function loadFont(weight: 400 | 600 | 700): Font {
  const file = readFileSync(
    path.join(
      web,
      `assets/fonts/geist-sans-latin-${String(weight)}-normal.woff`,
    ),
  );
  return opentype.parse(
    file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
  );
}
const fonts = { 400: loadFont(400), 600: loadFont(600), 700: loadFont(700) };

const copy = {
  headline: ["Prácticas remuneradas", "en el extranjero"],
  sub: "Para estudiantes de carreras técnicas",
  host: "iaeste.es",
};

/** Grey level to colour, darkest first: the photo's tones on our palette. */
const toneStops: [number, string][] = [
  [0, colours.night],
  [0.5, colours.navy],
  [0.82, colours.blue],
  [1, colours.sky],
];

function rgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toneAt(t: number): [number, number, number] {
  const upper = toneStops.findIndex(([at]) => at >= t);
  const index = Math.min(Math.max(upper, 1), toneStops.length - 1);
  const low = toneStops[index - 1];
  const high = toneStops[index];
  if (!low || !high) throw new Error("The duotone needs two stops");
  const k = (t - low[0]) / (high[0] - low[0]);
  const [r0, g0, b0] = rgb(low[1]);
  const [r1, g1, b1] = rgb(high[1]);
  const mix = (a: number, b: number) => Math.round(a + (b - a) * k);
  return [mix(r0, r1), mix(g0, g1), mix(b0, b1)];
}

/** The source photo as a navy duotone. */
async function navyPhoto(): Promise<Sharp> {
  const { data, info } = await sharp(path.join(files, "iaeste-photo.jpg"))
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const lut = Array.from({ length: 256 }, (_, i) => toneAt(i / 255));
  const out = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < data.length; i++) {
    const [r, g, b] = lut[data[i] ?? 0] ?? [0, 0, 0];
    out[i * 3] = r;
    out[i * 3 + 1] = g;
    out[i * 3 + 2] = b;
  }
  return sharp(out, {
    raw: { width: info.width, height: info.height, channels: 3 },
  });
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Cover {
  name: string;
  width: number;
  height: number;
  /** What every device shows; logo and text must stay inside it. */
  safe: Rect;
  /** The photo fills the canvas from `left` and fades in over `fade` px. */
  photo: { left: number; fade: number; position: string };
  /** Top-left of the content block. */
  x: number;
  y: number;
  logoHeight: number;
  headlineSize: number;
  subSize: number;
  /** Set the headline on one line instead of two. */
  oneLine?: boolean;
}

const covers: Cover[] = [
  {
    // LinkedIn pages crop to 1128x191, the middle 268 px of the height.
    name: "cover-linkedin",
    width: 1584,
    height: 396,
    safe: { x: 396, y: 64, width: 1188, height: 268 },
    photo: { left: 900, fade: 360, position: "attention" },
    x: 440,
    y: 104,
    logoHeight: 60,
    headlineSize: 34,
    subSize: 19,
    oneLine: true,
  },
  {
    // Facebook's phone app shows the centred 16:9 crop.
    name: "cover-facebook",
    width: 1640,
    height: 624,
    safe: { x: 265, y: 0, width: 1110, height: 624 },
    photo: { left: 860, fade: 380, position: "attention" },
    x: 330,
    y: 150,
    logoHeight: 92,
    headlineSize: 58,
    subSize: 26,
  },
  {
    // YouTube shows only the centred 1235x338 on phones.
    name: "cover-youtube",
    width: 2048,
    height: 1152,
    safe: { x: 406, y: 407, width: 1235, height: 338 },
    photo: { left: 1060, fade: 420, position: "attention" },
    x: 452,
    y: 432,
    logoHeight: 72,
    headlineSize: 56,
    subSize: 25,
  },
];

const TRACKING = { headline: -0.028, body: -0.005 };

/** One line of text as SVG paths, with its ink box in canvas units. */
function textLine(
  font: Font,
  text: string,
  x: number,
  baseline: number,
  fontSize: number,
  fill: string,
  tracking: number,
): { svg: string; box: Rect } {
  const line = layoutLine(font, text, baseline, { fontSize, tracking });
  const d = line.glyphs.map((g) => g.d).join("");
  return {
    svg: `<path transform="translate(${String(x)} 0)" fill="${fill}" d="${d}"/>`,
    box: {
      x: x + line.ink.minX,
      y: line.ink.minY,
      width: line.ink.maxX - line.ink.minX,
      height: line.ink.maxY - line.ink.minY,
    },
  };
}

const LOGO_VIEWBOX = { width: 431.13, height: 128.14 };
/** The «I» of IAESTE is this share of the logo's height: the clear space. */
const LOGO_CLEAR_SPACE = (76.15 - 12.7) / LOGO_VIEWBOX.height;

function logo(
  x: number,
  y: number,
  height: number,
): { svg: string; box: Rect } {
  const width = (height * LOGO_VIEWBOX.width) / LOGO_VIEWBOX.height;
  const source = readFileSync(
    path.join(web, "public/brand/spain-horizontal-white.svg"),
    "utf8",
  );
  const svg = source.replace(
    "<svg ",
    `<svg x="${String(x)}" y="${String(y)}" width="${width.toFixed(2)}" height="${String(height)}" `,
  );
  return { svg, box: { x, y, width, height } };
}

function inside(box: Rect, area: Rect): boolean {
  return (
    box.x >= area.x &&
    box.y >= area.y &&
    box.x + box.width <= area.x + area.width &&
    box.y + box.height <= area.y + area.height
  );
}

/** Logo, headline, sub line and host, stacked from (x, y). */
function content(cover: Cover): { svg: string; boxes: Rect[] } {
  const { x, y, logoHeight, headlineSize: h, subSize: s } = cover;
  const parts = [logo(x, y, logoHeight)];
  let baseline = y + logoHeight + logoHeight * 0.62 + h * 0.74;
  const lines = cover.oneLine ? [copy.headline.join(" ")] : copy.headline;
  for (const text of lines) {
    parts.push(
      textLine(
        fonts[700],
        text,
        x,
        baseline,
        h,
        colours.white,
        TRACKING.headline,
      ),
    );
    baseline += h * 1.06;
  }
  baseline += s * 0.55;
  const sub = textLine(
    fonts[400],
    copy.sub,
    x,
    baseline,
    s,
    "rgba(255,255,255,0.88)",
    TRACKING.body,
  );
  const host = textLine(
    fonts[600],
    copy.host,
    sub.box.x + sub.box.width + s * 1.2,
    baseline,
    s,
    colours.sky,
    TRACKING.body,
  );
  parts.push(sub, host);
  return {
    svg: parts.map((p) => p.svg).join("\n"),
    boxes: parts.map((p) => p.box),
  };
}

async function photoLayer(cover: Cover, photo: Sharp): Promise<string> {
  const width = cover.width - cover.photo.left;
  const jpeg = await photo
    .clone()
    .resize(width, cover.height, {
      fit: "cover",
      position: cover.photo.position,
    })
    .jpeg({ quality: 92 })
    .toBuffer();
  return `<image x="${String(cover.photo.left)}" y="0" width="${String(width)}" height="${String(cover.height)}" href="data:image/jpeg;base64,${jpeg.toString("base64")}" mask="url(#fade)"/>`;
}

async function coverSvg(cover: Cover, photo: Sharp): Promise<string> {
  const { width, height } = cover;
  const block = content(cover);
  for (const box of block.boxes) {
    if (!inside(box, cover.safe)) {
      throw new Error(
        `${cover.name}: ${JSON.stringify(box)} leaves the safe area`,
      );
    }
  }
  const [logoBox] = block.boxes;
  const clear = (logoBox?.height ?? 0) * LOGO_CLEAR_SPACE;
  if (logoBox && logoBox.x + logoBox.width + clear > cover.photo.left) {
    throw new Error(`${cover.name}: the logo's clear space reaches the photo`);
  }
  const fadeEnd = cover.photo.left + cover.photo.fade;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}" viewBox="0 0 ${String(width)} ${String(height)}">
<defs>
  <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="0" cy="${String(height)}" r="${String(width * 0.75)}" gradientTransform="translate(0 ${String(height)}) scale(1 ${((height / width) * 1.6).toFixed(3)}) translate(0 ${String(-height)})">
    <stop offset="0" stop-color="${colours.blue}" stop-opacity="0.55"/>
    <stop offset="0.5" stop-color="${colours.navy}" stop-opacity="0.6"/>
    <stop offset="1" stop-color="${colours.night}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="fadeRamp" gradientUnits="userSpaceOnUse" x1="${String(cover.photo.left)}" x2="${String(fadeEnd)}" y1="0" y2="0">
    <stop offset="0" stop-color="#000"/>
    <stop offset="1" stop-color="#fff"/>
  </linearGradient>
  <mask id="fade"><rect width="${String(width)}" height="${String(height)}" fill="url(#fadeRamp)"/></mask>
</defs>
<rect width="${String(width)}" height="${String(height)}" fill="${colours.night}"/>
<rect width="${String(width)}" height="${String(height)}" fill="url(#glow)"/>
${await photoLayer(cover, photo)}
${block.svg}
</svg>`;
}

async function write(name: string, image: Sharp): Promise<void> {
  const file = path.join(files, `${name}.jpg`);
  await image.jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  await sharp(file)
    .resize(720)
    .webp({ quality: 72 })
    .toFile(path.join(previews, `${name}.webp`));
  console.log(`${name}.jpg`);
}

const photo = await navyPhoto();
await write("iaeste-photo-navy", photo.clone());
for (const cover of covers) {
  await write(cover.name, sharp(Buffer.from(await coverSvg(cover, photo))));
}
