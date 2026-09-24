import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  arc,
  isInside,
  labelBox,
  labelSides,
  nearestNeighbourEdges,
} from "./network";

describe("nearestNeighbourEdges", () => {
  const valencia = [-0.34, 39.48] as const;
  const zaragoza = [-0.89, 41.68] as const;
  const lleida = [0.62, 41.61] as const;
  const madrid = [-3.7, 40.42] as const;
  const lasPalmas = [-15.44, 28.12] as const;

  it("links each place to its two nearest, once", () => {
    const edges = nearestNeighbourEdges([valencia, zaragoza, lleida, madrid]);
    const keys = edges.map((edge) => edge.join("-"));
    assert.equal(new Set(keys).size, keys.length);
    assert.ok(keys.includes("1-2"), "Zaragoza and Lleida are linked");
    for (const [a, b] of edges) assert.ok(a < b);
  });

  it("gives the Canary Islands a single link out", () => {
    const edges = nearestNeighbourEdges([
      valencia,
      zaragoza,
      lleida,
      madrid,
      lasPalmas,
    ]);
    const fromCanaries = edges.filter(([a, b]) => a === 4 || b === 4);
    assert.equal(fromCanaries.length, 1);
  });

  it("handles one place", () => {
    assert.deepEqual(nearestNeighbourEdges([madrid]), []);
  });
});

describe("labels", () => {
  it("moves a label left when a neighbour sits to the right", () => {
    assert.deepEqual(
      labelSides(
        [
          [100, 100],
          [180, 105],
          [400, 400],
        ],
        { width: 800, labelWidth: 150 },
      ),
      ["left", "right", "right"],
    );
  });

  it("moves a label left near the right edge", () => {
    assert.deepEqual(
      labelSides([[750, 100]], { width: 800, labelWidth: 150 }),
      ["left"],
    );
  });

  it("measures a label box on its side", () => {
    const right = labelBox([100, 100], "right", "Lleida", {
      offset: 19,
      fontSize: 20,
    });
    assert.ok(isInside([130, 100], right));
    assert.ok(!isInside([80, 100], right));
    const left = labelBox([100, 100], "left", "Lleida", {
      offset: 19,
      fontSize: 20,
    });
    assert.ok(isInside([70, 100], left));
  });
});

describe("arc", () => {
  it("draws a quadratic curve between the two points", () => {
    assert.match(arc([0, 0], [100, 0]), /^M0\.0 0\.0Q50\.0 16\.0 100\.0 0\.0$/);
  });
});
