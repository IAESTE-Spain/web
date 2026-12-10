import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { BadgeOptions, Vec3 } from "./physics";
import { Badge, STEP } from "./physics";

const options: BadgeOptions = {
  anchor: [0, 2.4, 0],
  segments: 4,
  segmentLength: 0.4,
  hang: 0.85,
  gravity: 45,
  start: [0.8, 2.6, 0],
};

/** Runs whole seconds of 60 fps frames, or until the badge settles. */
function run(badge: Badge, seconds: number) {
  for (let t = 0; t < seconds && !badge.asleep; t += 1 / 60) {
    badge.advance(1 / 60);
  }
}

function distance(a: Vec3, b: Vec3) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

describe("Badge", () => {
  it("falls, swings and settles hanging straight below the anchor", () => {
    const badge = new Badge(options);
    run(badge, 30);
    assert.ok(badge.asleep, "settles within 30 seconds");
    const rest =
      options.anchor[1] -
      options.segments * options.segmentLength -
      options.hang;
    assert.ok(Math.abs(badge.card[0]) < 0.02, `x ${badge.card[0]}`);
    assert.ok(Math.abs(badge.card[1] - rest) < 0.03, `y ${badge.card[1]}`);
    assert.ok(Math.abs(badge.twist) < 0.02);
    const { y, z } = badge.basis();
    assert.ok(y[1] > 0.999, "hangs upright");
    assert.ok(z[2] > 0.999, "faces the viewer");
  });

  it("keeps the strap from stretching and the card at its hang", () => {
    const badge = new Badge(options);
    for (let i = 0; i < 240; i++) {
      badge.advance(1 / 60);
      badge.strap.slice(1).forEach((p, s) => {
        const above = badge.strap[s] ?? p;
        const d = distance(above, p);
        // The strap gives a little when it catches the falling card.
        assert.ok(d <= options.segmentLength * 1.08, `segment ${s}: ${d}`);
      });
      assert.ok(
        Math.abs(distance(badge.clip, badge.card) - options.hang) < 0.02,
      );
    }
    assert.deepEqual(badge.strap[0], options.anchor);
  });

  it("follows a drag at the grabbed point and wakes when grabbed", () => {
    const badge = new Badge(options);
    run(badge, 30);
    assert.ok(badge.asleep);
    const point: Vec3 = [badge.card[0] + 0.2, badge.card[1] - 0.3, 0];
    badge.grab(point);
    assert.ok(!badge.asleep);
    const target: Vec3 = [point[0] + 0.6, point[1] + 0.2, 0];
    for (let i = 0; i < 60; i++) {
      badge.drag(target);
      badge.advance(1 / 60);
    }
    const { x, y, z } = badge.basis();
    const [cx, cy, cz] = badge.card;
    const held: Vec3 = [
      cx + x[0] * 0.2 - y[0] * 0.3,
      cy + x[1] * 0.2 - y[1] * 0.3,
      cz + x[2] * 0.2 - y[2] * 0.3,
    ];
    assert.equal(z.length, 3);
    assert.ok(distance(held, target) < 0.15, `held point ${held.join(", ")}`);
  });

  it("spins when flung sideways, then unwinds and settles", () => {
    const badge = new Badge(options);
    run(badge, 30);
    badge.grab([...badge.card]);
    for (let i = 0; i < 20; i++) {
      badge.drag([badge.card[0] + 0.12, badge.card[1], 0]);
      badge.advance(STEP * 2);
    }
    badge.release([7, 0, 0]);
    let turned = 0;
    for (let i = 0; i < 120; i++) {
      badge.advance(1 / 60);
      turned = Math.max(turned, Math.abs(badge.twist));
    }
    assert.ok(turned > Math.PI / 2, `turned ${turned}`);
    run(badge, 40);
    assert.ok(badge.asleep);
    assert.ok(Math.abs(badge.twist) < 0.02);
  });

  it("sways in a gust and settles again once it has passed", () => {
    const badge = new Badge(options);
    run(badge, 30);
    const rest = badge.card[0];
    badge.gust([5, 0, 0], 2);
    assert.ok(!badge.asleep);
    let furthest = 0;
    for (let i = 0; i < 150; i++) {
      badge.advance(1 / 60);
      furthest = Math.max(furthest, badge.card[0] - rest);
    }
    assert.ok(furthest > 0.05, `moved ${furthest}`);
    assert.ok(!badge.gusting);
    run(badge, 30);
    assert.ok(badge.asleep);
  });

  it("ignores long frame gaps instead of exploding", () => {
    const badge = new Badge(options);
    badge.advance(5);
    for (const p of [...badge.strap, badge.card]) {
      for (const v of p) assert.ok(Number.isFinite(v));
    }
    assert.ok(distance(badge.card, options.start) < 0.5);
  });
});
