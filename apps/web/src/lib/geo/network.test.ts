import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { labelSides } from "./network";

describe("labelSides", () => {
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
});
