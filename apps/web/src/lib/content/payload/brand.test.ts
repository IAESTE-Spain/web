import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { fillBlanks } from "./brand";

describe("fillBlanks", () => {
  it("fills blank text from the fallback and keeps lists as they are", () => {
    const guide = {
      hero: { heading: "Marca", lead: "" },
      rules: [{ title: "" }],
    };
    const fallback = {
      hero: { heading: "Seed", lead: "Seed lead" },
      rules: [{ title: "Seed rule" }, { title: "Another" }],
    };
    assert.deepEqual(fillBlanks(guide, fallback), {
      hero: { heading: "Marca", lead: "Seed lead" },
      rules: [{ title: "" }],
    });
  });
});
