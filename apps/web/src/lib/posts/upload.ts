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
 * The request body, or a 413 once it passes the upload limit, read in chunks
 * so an oversized body is never held in memory whole.
 */
export async function readUploadBody(
  request: Request,
): Promise<{ ok: true; body: Uint8Array<ArrayBuffer> } | Failure> {
  const max = MAX_UPLOAD_BYTES + MAX_FIELDS_BYTES;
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
 * An uploaded background image as a JPEG data URI cropped to `size`. Checks
 * the bytes themselves, not the type the browser claimed: JPEG, PNG or WebP,
 * at most 8 MB and 50 megapixels.
 */
export async function uploadedBackdrop(
  data: Buffer,
  size: { width: number; height: number },
): Promise<{ ok: true; src: string } | Failure> {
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
    const jpeg = await sharp(data, { limitInputPixels: MAX_UPLOAD_PIXELS })
      .rotate()
      .resize(size.width, size.height, { fit: "cover" })
      .jpeg({ quality: 82 })
      .toBuffer();
    return {
      ok: true,
      src: `data:image/jpeg;base64,${jpeg.toString("base64")}`,
    };
  } catch {
    return notAccepted;
  }
}
