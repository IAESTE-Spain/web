import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { parseSender } from "./email";

describe("parseSender", () => {
  it("splits a named sender", () => {
    assert.deepEqual(parseSender("IAESTE Spain <hola@iaeste.es>"), {
      name: "IAESTE Spain",
      address: "hola@iaeste.es",
    });
  });

  it("uses a bare address as its own name", () => {
    for (const from of ["hola@iaeste.es", "<hola@iaeste.es>"]) {
      assert.deepEqual(parseSender(from), {
        name: "hola@iaeste.es",
        address: "hola@iaeste.es",
      });
    }
  });
});
