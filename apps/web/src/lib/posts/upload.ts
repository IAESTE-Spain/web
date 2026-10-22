import type { Sharp } from "sharp";
import sharp from "sharp";

import { MAX_UPLOAD_BYTES } from "./types";

export { MAX_UPLOAD_BYTES };
/** About 50 megapixels, more than any phone camera takes. */
export const MAX_UPLOAD_PIXELS = 50_000_000;
/** Room for the text fields that come with the image. */
const MAX_FIELDS_BYTES = 64 * 1024;
const ACCEPTED_FORMATS = new Set(["jpeg", "png", "webp"]);

interface Failure {
  ok: false;
  status: 400 | 413;
  error: string;
}

/**
 * The request body, or a 413 once it passes the upload limit for `files`
 * images, read in chunks so an oversized body is never held in memory whole.
 */
export async function readUploadBody(
  request: Request,
  files = 1,
): Promise<{ ok: true; body: Uint8Array<ArrayBuffer> } | Failure> {
  const max = MAX_UPLOAD_BYTES * files + MAX_FIELDS_BYTES;
  const tooLarge: Failure = {
    ok: false,
    status: 413,
    error: "Image larger than 8 MB",
  };
  if (Number(request.headers.get("content-length")) > max) return tooLarge;
  if (!request.body) return { ok: true, body: new Uint8Array() };
  const chunks: Uint8Array[] = [];
  let length = 0;
  const reader = request.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > max) {
      await reader.cancel();
      return tooLarge;
    }
    chunks.push(value);
  }
  return { ok: true, body: Buffer.concat(chunks) };
}

/**
 * Decodes an upload, checking the bytes themselves, not the type the browser
 * claimed: JPEG, PNG or WebP, at most 8 MB and 50 megapixels. `encode` turns
 * the checked image into the data URI it returns.
 */
async function checkedUpload<T>(
  data: Buffer,
  encode: (image: Sharp) => Promise<T>,
): Promise<({ ok: true } & T) | Failure> {
  if (data.length > MAX_UPLOAD_BYTES) {
    return { ok: false, status: 413, error: "Image larger than 8 MB" };
  }
  const notAccepted: Failure = {
    ok: false,
    status: 400,
    error: "Use a JPEG, PNG or WebP image",
  };
  try {
    const { format, width, height } = await sharp(data).metadata();
    if (!ACCEPTED_FORMATS.has(format)) return notAccepted;
    if (width * height > MAX_UPLOAD_PIXELS) {
      return {
        ok: false,
        status: 413,
        error: "Image larger than 50 megapixels",
      };
    }
    const image = sharp(data, { limitInputPixels: MAX_UPLOAD_PIXELS }).rotate();
    return { ok: true, ...(await encode(image)) };
  } catch {
    return notAccepted;
  }
}

/**
 * An uploaded background image as a JPEG data URI cropped to `size`. `mono`
 * drops the colour, for an image the template tints itself.
 */
export function uploadedBackdrop(
  data: Buffer,
  size: { width: number; height: number },
  mono = false,
): Promise<{ ok: true; src: string } | Failure> {
  return checkedUpload(data, async (image) => {
    const resized = image.resize(size.width, size.height, { fit: "cover" });
    const jpeg = await (mono ? resized.grayscale() : resized)
      .jpeg({ quality: 82 })
      .toBuffer();
    return { src: `data:image/jpeg;base64,${jpeg.toString("base64")}` };
  });
}

/**
 * An uploaded logo as a PNG data URI that keeps its transparency, trimmed
 * of the margin around it and scaled to fit `box`, with its width over height.
 */
export function uploadedLogo(
  data: Buffer,
  box: { width: number; height: number },
): Promise<{ ok: true; src: string; aspect: number } | Failure> {
  return checkedUpload(data, async (image) => {
    const { data: png, info } = await image
      .trim()
      .resize(box.width, box.height, {
        fit: "inside",
        withoutEnlargement: true,
      })
      .png()
      .toBuffer({ resolveWithObject: true });
    return {
      src: `data:image/png;base64,${png.toString("base64")}`,
      aspect: info.width / info.height,
    };
  });
}
