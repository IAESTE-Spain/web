import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import sharp from "sharp";

import { formatBytes } from "../../brand/guide";
import { brandFilesFor } from "./brand";

const publicDir = path.join(import.meta.dirname, "../../../../public");

test("every seeded brand file and its preview exist, with the size stated", async () => {
  for (const file of brandFilesFor("es")) {
    const onDisk = path.join(publicDir, file.url);
    assert.equal(statSync(onDisk).size, file.bytes, file.filename);
    assert.ok(file.preview && existsSync(path.join(publicDir, file.preview)));
    if (file.width) {
      const { width, height } = await sharp(onDisk).metadata();
      assert.deepEqual([width, height], [file.width, file.height]);
    }
  }
});

test("formatBytes", () => {
  assert.equal(formatBytes(56835, "en"), "57 kB");
  assert.equal(formatBytes(1284566, "es"), "1,3 MB");
});
