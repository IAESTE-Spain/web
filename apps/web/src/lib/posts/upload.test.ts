import assert from "node:assert/strict";
import { describe, it } from "node:test";
import sharp from "sharp";

import { MAX_UPLOAD_BYTES, readUploadBody, uploadedBackdrop } from "./upload";

const SIZE = { width: 108, height: 135 };

const image = (format: "png" | "webp" | "gif", width = 40, height = 30) =>
  sharp({
    create: { width, height, channels: 3, background: "#1B75BB" },
  })
    .toFormat(format)
    .toBuffer();

describe("uploadedBackdrop", () => {
  it("crops a PNG or WebP to the post size as a JPEG", async () => {
    for (const format of ["png", "webp"] as const) {
      const result = await uploadedBackdrop(await image(format), SIZE);
      assert.ok(result.ok, format);
      const jpeg = Buffer.from(result.src.split(",")[1] ?? "", "base64");
      const meta = await sharp(jpeg).metadata();
      assert.equal(meta.format, "jpeg");
      assert.equal(meta.width, SIZE.width);
      assert.equal(meta.height, SIZE.height);
    }
  });

  it("rejects other formats and bytes that are not an image", async () => {
    const gif = await uploadedBackdrop(await image("gif"), SIZE);
    assert.ok(!gif.ok && gif.status === 400);
    const text = await uploadedBackdrop(Buffer.from("<svg></svg>"), SIZE);
    assert.ok(!text.ok && text.status === 400);
  });

  it("rejects files and images that are too large", async () => {
    const heavy = await uploadedBackdrop(
      Buffer.alloc(MAX_UPLOAD_BYTES + 1),
      SIZE,
    );
    assert.ok(!heavy.ok && heavy.status === 413);
    const huge = await uploadedBackdrop(await image("png", 10_000, 6000), SIZE);
    assert.ok(!huge.ok && huge.status === 413);
  });
});

describe("readUploadBody", () => {
  it("reads a body under the limit and stops at one over it", async () => {
    const post = (body: Uint8Array<ArrayBuffer>) =>
      new Request("https://iaeste.test/post/offer", { method: "POST", body });
    const small = await readUploadBody(post(new Uint8Array(10)));
    assert.ok(small.ok && small.body.length === 10);
    const big = await readUploadBody(
      post(new Uint8Array(MAX_UPLOAD_BYTES * 2)),
    );
    assert.ok(!big.ok && big.status === 413);
  });
});
