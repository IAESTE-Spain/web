/**
 * Draws the badge's artwork into public/images/cocon-badge: the card's front
 * and back and a tile of the strap's pattern, as WebP. Text is set in Jost as
 * outlines, so the files need no font.
 *
 * Usage, from apps/web:
 *   tsx src/app/cocon/_components/badge/build-artwork.ts <lockup.png>
 * where <lockup.png> is the CoCon lockup (fan over «IAESTE Connect Conference
 * 2027 · València, Spain») from the event's graphic chart, in navy on a
 * transparent background. Only its alpha is used, so any single colour works.
 */
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { OverlayOptions } from "sharp";
import opentype from "opentype.js";
import sharp from "sharp";

const NAVY = "#19415a";
const SKY = "#27a9e1";
const YELLOW = "#f7dc3c";
const RED = "#cc2333";

/** The card's texture, close to its 5.4:8.6 shape. */
const CARD = { width: 640, height: 1024 };
/** One repeat of the strap's pattern, across and along the strap. */
const STRAP = { width: 128, height: 640 };
/** The fan ends this far down the trimmed lockup; the lettering is below. */
const FAN_SHARE = 0.75;

const lockupPath = process.argv[2];
if (!lockupPath) {
  console.error(
    "Usage: tsx src/app/cocon/_components/badge/build-artwork.ts <lockup.png>",
  );
  process.exit(1);
}

const here = import.meta.dirname;
const out = path.join(here, "../../../../../public/images/cocon-badge");
mkdirSync(out, { recursive: true });

function loadFont(weight: number) {
  const file = readFileSync(
    path.join(
      here,
      `../../../../../assets/fonts/jost-latin-${weight}-normal.woff`,
    ),
  );
  return opentype.parse(
    file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
  );
}
const medium = loadFont(500);
const semibold = loadFont(600);

/** A line of text as a path, centred on `cx` with its baseline at `y`. */
function text(
  font: opentype.Font,
  value: string,
  cx: number,
  y: number,
  size: number,
  fill: string,
) {
  const width = font.getAdvanceWidth(value, size);
  // Path.toPathData prints NaN for some coordinates, so format them here.
  const n = (v: number) => v.toFixed(2);
  const d = font
    .getPath(value, cx - width / 2, y, size)
    .commands.map((c) => {
      switch (c.type) {
        case "M":
        case "L":
          return `${c.type}${n(c.x)} ${n(c.y)}`;
        case "Q":
          return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
        case "C":
          return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
        case "Z":
          return "Z";
      }
    })
    .join("");
  return `<path d="${d}" fill="${fill}"/>`;
}

/** The lockup in one colour, trimmed to its ink, `width` pixels wide. */
async function lockup(colour: string, width: number, fanOnly: boolean) {
  const trimmed = await sharp(lockupPath).ensureAlpha().trim().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const height = fanOnly ? Math.round(meta.height * FAN_SHARE) : meta.height;
  const alpha = await sharp(trimmed)
    .extract({ left: 0, top: 0, width: meta.width, height })
    .extractChannel("alpha")
    .toBuffer();
  const tinted = await sharp({
    create: { width: meta.width, height, channels: 3, background: colour },
  })
    .joinChannel(alpha)
    .png()
    .toBuffer();
  return sharp(tinted).resize({ width }).png().toBuffer();
}

/** `art` laid over the image, centred on `cx` with its top at `top`. */
async function place(art: Buffer, cx: number, top: number) {
  const { width } = await sharp(art).metadata();
  return { input: art, left: Math.round(cx - width / 2), top };
}

/** The chart's three colours side by side along the card's bottom edge. */
function band(y: number, height: number) {
  const third = CARD.width / 3;
  return [SKY, YELLOW, RED]
    .map(
      (fill, i) =>
        `<rect x="${i * third}" y="${y}" width="${third + 0.5}" height="${height}" fill="${fill}"/>`,
    )
    .join("");
}

function svg(width: number, height: number, body: string) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`,
  );
}

async function write(
  name: string,
  source: Buffer,
  layers: OverlayOptions[],
  quality: number,
) {
  const file = path.join(out, name);
  const info = await sharp(source)
    .composite(layers)
    .webp({ quality, effort: 6, smartSubsample: true })
    .toFile(file);
  console.log(`${name}: ${info.width}×${info.height}, ${info.size} bytes`);
}

const cx = CARD.width / 2;
const bandTop = CARD.height - 56;

const front = svg(
  CARD.width,
  CARD.height,
  [
    `<rect width="100%" height="100%" fill="#fdfdfb"/>`,
    // The card shows at about a third of this size, so nothing is set below 40px.
    text(semibold, "CoCon 2027", cx, 532, 88, NAVY),
    text(medium, "IAESTE Connect Conference", cx, 592, 40, NAVY),
    `<rect x="${cx - 36}" y="640" width="72" height="4" fill="${RED}"/>`,
    text(semibold, "22–25.04.2027", cx, 742, 68, NAVY),
    text(medium, "València", cx, 820, 56, NAVY),
    band(bandTop, 56),
  ].join(""),
);

const back = svg(
  CARD.width,
  CARD.height,
  [
    `<rect width="100%" height="100%" fill="${NAVY}"/>`,
    text(semibold, "CoCon 2027", cx, 680, 88, "#ffffff"),
    text(medium, "València", cx, 760, 56, YELLOW),
    band(bandTop, 56),
  ].join(""),
);

/** Fine crossing threads, so the strap reads as woven up close. */
function weave() {
  const rows = Array.from(
    { length: STRAP.height / 4 },
    (_, i) =>
      `<rect y="${i * 4}" width="${STRAP.width}" height="1.4" fill="#000" opacity="0.14"/>`,
  ).join("");
  const columns = Array.from(
    { length: STRAP.width / 4 },
    (_, i) =>
      `<rect x="${i * 4 + 2}" width="1" height="${STRAP.height}" fill="#fff" opacity="0.05"/>`,
  ).join("");
  return rows + columns;
}

const sx = STRAP.width / 2;
const strap = svg(
  STRAP.width,
  STRAP.height,
  [
    `<rect width="100%" height="100%" fill="${NAVY}"/>`,
    `<rect x="7" width="5" height="100%" fill="${SKY}"/>`,
    `<rect x="${STRAP.width - 12}" width="5" height="100%" fill="${SKY}"/>`,
    // The lettering runs down the strap, read from its top end.
    `<g transform="translate(${sx} 230) rotate(90)">${text(semibold, "CoCon 2027", 0, 20, 58, "#ffffff")}</g>`,
    `<circle cx="${sx}" cy="420" r="6" fill="${YELLOW}"/>`,
    `<circle cx="${sx}" cy="630" r="6" fill="${RED}"/>`,
    weave(),
  ].join(""),
);

const strapFan = await sharp(await lockup("#ffffff", 112, true))
  .rotate(90)
  .toBuffer();
const strapFanHeight = (await sharp(strapFan).metadata()).height;

await write(
  "front.webp",
  front,
  [await place(await lockup(NAVY, 430, true), cx, 130)],
  86,
);
await write(
  "back.webp",
  back,
  [await place(await lockup("#ffffff", 460, true), cx, 190)],
  86,
);
await write(
  "strap.webp",
  strap,
  [await place(strapFan, sx, Math.round(525 - strapFanHeight / 2))],
  84,
);
