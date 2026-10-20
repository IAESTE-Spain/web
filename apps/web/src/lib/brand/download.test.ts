import assert from "node:assert/strict";
import { test } from "node:test";

import { logoFileName, pngHeight } from "./download";

test("pngHeight keeps the aspect ratio", () => {
  assert.equal(pngHeight("0 0 431.13 128.14"), 594);
  assert.equal(pngHeight("0 0 100 100", 50), 50);
  assert.throws(() => pngHeight("nope"));
});

test("logoFileName", () => {
  assert.equal(
    logoFileName("lleida", "vertical", "white", "png"),
    "iaeste-lleida-vertical-white.png",
  );
});
