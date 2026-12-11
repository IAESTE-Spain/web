import assert from "node:assert/strict";
import { test } from "node:test";
import { ImageResponse } from "next/og";
import sharp from "sharp";

import { loadEmblem, loadOgFonts } from "./assets";
import { OG_COLORS, OgCard } from "./card";

const SIZE = { width: 1200, height: 630 };

function luminance(rgb: number[]): number {
  const [r = 0, g = 0, b = 0] = rgb.map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(text: number[], background: number[]): number {
  return (luminance(text) + 0.05) / (luminance(background) + 0.05);
}

test("the card's text reads on a white photo", async () => {
  const white = await sharp({
    create: { ...SIZE, channels: 3, background: "white" },
  })
    .jpeg()
    .toBuffer();
  const card = OgCard({
    siteName: "IAESTE España",
    title: "CoCon",
    eyebrow: "Blog",
    emblem: await loadEmblem(),
    photo: `data:image/jpeg;base64,${white.toString("base64")}`,
    host: "iaeste.test",
  });
  const png = new ImageResponse(card, { ...SIZE, fonts: await loadOgFonts() });
  const pixels = await sharp(Buffer.from(await png.arrayBuffer()))
    .removeAlpha()
    .raw()
    .toBuffer();
  // A row between the emblem and the title, where only the background shows.
  const background = (x: number) => {
    const start = (200 * SIZE.width + x) * 3;
    return [...pixels.subarray(start, start + 3)];
  };
  const sky = [1, 3, 5].map((i) => parseInt(OG_COLORS.sky.slice(i, i + 2), 16));

  assert.ok(contrast([255, 255, 255], background(792)) >= 4.5, "title");
  assert.ok(contrast(sky, background(480)) >= 4.5, "eyebrow");
});
