// Generates the on-brand placeholder images under public/images: a navy/blue
// radial gradient (matching packages/ui/src/styles/theme.css) with a faint
// IAESTE emblem watermark. These stand in for photo bands and card covers
// where no real photograph is available yet, and are deliberately abstract
// so they read as placeholders rather than finished photography.
//
// Run from apps/web: `node scripts/generate-placeholders.mjs`.
/* global Buffer, console */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const EMBLEM_SVG = join(ROOT, "public/brand/emblem-white.svg");
const OUT_DIR = join(ROOT, "public/images");
mkdirSync(OUT_DIR, { recursive: true });

// Brand tokens from packages/ui/src/styles/theme.css.
const NAVY = "#0b3d59";
const BLUE = "#1a84d7";
const NIGHT = "#0e2436"; // close hex match for --night: oklch(0.2 0.05 238)
const SKY = "#6ab3ed";

const emblemMarkup = readFileSync(EMBLEM_SVG, "utf8");
const emblemInner = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(emblemMarkup)?.[1];
if (!emblemInner) throw new Error(`Could not parse ${EMBLEM_SVG}`);

// The emblem's own viewBox, so it can be re-centred and rescaled freely.
const VIEW_BOX = { x: 196, y: 69, w: 602, h: 647 };

/**
 * @param {number} width
 * @param {number} height
 * @param {{
 *   focalX?: number, focalY?: number,
 *   emblemScale?: number, emblemX?: number, emblemY?: number,
 *   emblemOpacity?: number, emblemRotate?: number,
 * }} opts Percent positions are 0..100.
 */
function bandSvg(width, height, opts) {
  const {
    focalX = 80,
    focalY = 0,
    emblemScale = 1.15,
    emblemX = 82,
    emblemY = 78,
    emblemOpacity = 0.1,
    emblemRotate = 0,
  } = opts;

  const emblemSize = height * emblemScale;
  const scale = emblemSize / VIEW_BOX.h;
  const translateX =
    (emblemX / 100) * width - (VIEW_BOX.x + VIEW_BOX.w / 2) * scale;
  const translateY =
    (emblemY / 100) * height - (VIEW_BOX.y + VIEW_BOX.h / 2) * scale;
  const rotateOrigin = {
    x: VIEW_BOX.x + VIEW_BOX.w / 2,
    y: VIEW_BOX.y + VIEW_BOX.h / 2,
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <radialGradient id="g" cx="${focalX}%" cy="${focalY}%" r="105%">
      <stop offset="0%" stop-color="${BLUE}"/>
      <stop offset="42%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NIGHT}"/>
    </radialGradient>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${NIGHT}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${NIGHT}" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#g)"/>
  <g transform="translate(${translateX} ${translateY}) scale(${scale})" opacity="${emblemOpacity}" fill="${SKY}">
    <g transform="rotate(${emblemRotate} ${rotateOrigin.x} ${rotateOrigin.y})">
      ${emblemInner}
    </g>
  </g>
  <rect width="${width}" height="${height}" fill="url(#scrim)"/>
</svg>`;
}

const jobs = [
  // Full-bleed dark bands: home hero, the closing CTA band, and static page
  // heroes. ≤2400px wide, as specced for hero-sized images.
  {
    name: "placeholder-hero-1",
    w: 2400,
    h: 1500,
    opts: { focalX: 80, focalY: 0, emblemX: 84, emblemY: 74, emblemRotate: -6 },
  },
  {
    name: "placeholder-hero-2",
    w: 2400,
    h: 1500,
    opts: { focalX: 18, focalY: 8, emblemX: 20, emblemY: 78, emblemRotate: 6 },
  },
  {
    name: "placeholder-hero-3",
    w: 2400,
    h: 1350,
    opts: {
      focalX: 70,
      focalY: 90,
      emblemX: 78,
      emblemY: 26,
      emblemRotate: 10,
    },
  },
  {
    name: "placeholder-hero-4",
    w: 2400,
    h: 1350,
    opts: {
      focalX: 30,
      focalY: 100,
      emblemX: 26,
      emblemY: 30,
      emblemRotate: -10,
    },
  },
  {
    name: "placeholder-hero-5",
    w: 2400,
    h: 1350,
    opts: { focalX: 85, focalY: 15, emblemX: 80, emblemY: 70, emblemRotate: 4 },
  },
  // Card covers: blog posts and events. ≤1200px wide, as specced for cards.
  {
    name: "placeholder-card-1",
    w: 1200,
    h: 750,
    opts: {
      focalX: 78,
      focalY: 5,
      emblemX: 82,
      emblemY: 70,
      emblemScale: 1.3,
      emblemRotate: -8,
    },
  },
  {
    name: "placeholder-card-2",
    w: 1200,
    h: 750,
    opts: {
      focalX: 22,
      focalY: 95,
      emblemX: 22,
      emblemY: 32,
      emblemScale: 1.3,
      emblemRotate: 8,
    },
  },
  {
    name: "placeholder-card-3",
    w: 1200,
    h: 750,
    opts: {
      focalX: 85,
      focalY: 90,
      emblemX: 78,
      emblemY: 28,
      emblemScale: 1.3,
      emblemRotate: 12,
    },
  },
  {
    name: "placeholder-card-4",
    w: 1200,
    h: 750,
    opts: {
      focalX: 15,
      focalY: 10,
      emblemX: 24,
      emblemY: 72,
      emblemScale: 1.3,
      emblemRotate: -12,
    },
  },
  // Supporting section image (the about page).
  {
    name: "placeholder-section-1",
    w: 1200,
    h: 800,
    opts: {
      focalX: 50,
      focalY: 0,
      emblemX: 50,
      emblemY: 62,
      emblemScale: 1.5,
      emblemOpacity: 0.09,
    },
  },
];

for (const job of jobs) {
  const svg = bandSvg(job.w, job.h, job.opts);
  const buffer = await sharp(Buffer.from(svg))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  const outPath = join(OUT_DIR, `${job.name}.jpg`);
  writeFileSync(outPath, buffer);
  console.log(
    job.name,
    `${(buffer.length / 1024).toFixed(0)} KB`,
    "->",
    outPath,
  );
}
