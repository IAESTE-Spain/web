import type { LogoColour, LogoLayout } from "./guide";

export const pngWidth = 2000;

/** The file name a logo downloads as. */
export function logoFileName(
  slug: string,
  layout: LogoLayout,
  colour: LogoColour,
  format: "svg" | "png" | "eps",
): string {
  return `iaeste-${slug}-${layout}-${colour}.${format}`;
}

/** The PNG height for a given width, from an SVG `viewBox` attribute. */
export function pngHeight(viewBox: string, width = pngWidth): number {
  const [, , w, h] = viewBox
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (!w || !h) throw new Error(`Invalid viewBox: ${viewBox}`);
  return Math.round((width * h) / w);
}

/** Renders the SVG at `src` as a transparent 2000px wide PNG and downloads it. */
export async function downloadPng(src: string, fileName: string) {
  const svg = await (await fetch(src)).text();
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1];
  if (!viewBox) throw new Error(`${src} has no viewBox`);
  const height = pngHeight(viewBox);

  const image = new Image();
  image.src = src;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = pngWidth;
  canvas.height = height;
  canvas.getContext("2d")?.drawImage(image, 0, 0, pngWidth, height);
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/png");
  });
  if (!blob) throw new Error("Could not encode the PNG");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
