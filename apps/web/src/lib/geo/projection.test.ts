import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { Point, Rect } from "./projection";
import {
  createSpainLayout,
  isInCanaries,
  splitCanaries,
  svgPath,
} from "./projection";
import { spainOutline } from "./spain-outline";

const layout = createSpainLayout(spainOutline.spain, {
  width: 800,
  padding: 28,
  insetPadding: 16,
});

const inside = ([x, y]: Point, rect: Rect) =>
  x >= rect.x &&
  x <= rect.x + rect.width &&
  y >= rect.y &&
  y <= rect.y + rect.height;
const frame = { x: 0, y: 0, width: layout.width, height: layout.height };

describe("createSpainLayout", () => {
  it("keeps the whole country inside the drawing", () => {
    for (const city of [
      [-3.7, 40.42], // Madrid
      [3.3, 42.32], // Cap de Creus, the easternmost point of the Peninsula
      [-9.3, 42.9], // Fisterra
      [4.3, 39.9], // Menorca
      [-5.32, 35.89], // Ceuta
      [-2.94, 35.29], // Melilla
    ] as const) {
      assert.ok(
        inside(layout.project(city), frame),
        `${city.join(",")} is drawn`,
      );
    }
  });

  it("puts the Canary Islands in the inset and nothing else", () => {
    assert.ok(inside(layout.project([-15.44, 28.12]), layout.inset));
    assert.ok(inside(layout.project([-17.9, 27.8]), layout.inset), "El Hierro");
    for (const place of [
      [-6.29, 36.53], // Cádiz
      [-5.6, 36.01], // Tarifa
      [-5.32, 35.89], // Ceuta
      [-7.0, 37.2], // Huelva coast
    ] as const) {
      assert.ok(
        !inside(layout.project(place), layout.inset),
        `${place.join(",")} is clear`,
      );
    }
  });

  it("keeps geography in the right order", () => {
    const [madridX, madridY] = layout.project([-3.7, 40.42]);
    const [barcelonaX] = layout.project([2.17, 41.39]);
    const [, sevillaY] = layout.project([-5.98, 37.39]);
    assert.ok(barcelonaX > madridX);
    assert.ok(sevillaY > madridY);
  });

  it("draws the Canary Islands at the same scale as the mainland", () => {
    assert.equal(layout.canaries.scale(), layout.mainland.scale());
  });
});

describe("splitCanaries", () => {
  it("separates the seven islands from the rest", () => {
    const { main, canaries } = splitCanaries(spainOutline.spain);
    assert.ok(canaries.coordinates.length >= 7);
    assert.equal(
      main.coordinates.length + canaries.coordinates.length,
      spainOutline.spain.coordinates.length,
    );
  });
});

describe("isInCanaries", () => {
  it("only matches the archipelago", () => {
    assert.equal(isInCanaries([-16.25, 28.46]), true);
    assert.equal(isInCanaries([-5.98, 37.39]), false);
    assert.equal(isInCanaries([-9, 29]), false);
  });
});

describe("svgPath", () => {
  it("emits rounded path data", () => {
    const d = svgPath(layout.mainland, spainOutline.regions, frame);
    assert.match(d, /^M/);
    assert.doesNotMatch(d, /\d\.\d{2,}/);
  });
});
