import assert from "node:assert/strict";
import { describe, it } from "node:test";

import ca from "../../../messages/ca.json";
import en from "../../../messages/en.json";
import es from "../../../messages/es.json";
import { clip } from "./content-texts";
import { FRAME_TEXTS, POST_TEXTS, resolveTexts } from "./texts";
import { postTemplates } from "./types";

const spec = {
  name: { max: 20, required: true },
  committee: { max: 20 },
} as const;
const defaults = { name: "Laura", committee: "IAESTE LC Valencia" };
const content = { name: "Ana", committee: "" };

describe("resolveTexts", () => {
  it("takes what was sent, trimmed", () => {
    assert.deepEqual(
      resolveTexts(spec, { name: " Ana ", committee: "LC Lleida" }, defaults),
      { name: "Ana", committee: "LC Lleida" },
    );
  });

  it("falls back to the content, then the defaults, for a text that was not sent", () => {
    assert.deepEqual(resolveTexts(spec, {}, defaults), defaults);
    assert.deepEqual(resolveTexts(spec, {}, defaults, content), {
      name: "Ana",
      committee: undefined,
    });
  });

  it("leaves out a blank optional text, but falls back for a blank required one", () => {
    assert.deepEqual(
      resolveTexts(spec, { name: " ", committee: "" }, defaults, content),
      { name: "Ana", committee: undefined },
    );
    assert.deepEqual(resolveTexts(spec, {}, defaults, { name: " " }), defaults);
  });
});

describe("clip", () => {
  it("cuts a long text at a word and marks the cut", () => {
    assert.equal(clip("Prácticas en Brno", 20), "Prácticas en Brno");
    assert.equal(clip("Prácticas de ocho semanas", 15), "Prácticas de…");
    assert.equal(clip("Supercalifragilistic", 10), "Supercali…");
  });
});

describe("post text messages", () => {
  for (const [locale, messages] of Object.entries({ es, en, ca })) {
    it(`${locale} has a label and a default for every text`, () => {
      const { texts, defaults } = messages.BrandPosts;
      const labels: Record<string, string> = texts;
      for (const template of postTemplates) {
        const values: Record<string, string> = defaults[template];
        for (const [key, { max }] of Object.entries(POST_TEXTS[template])) {
          assert.ok(labels[key], `${template}.${key} label`);
          assert.ok(values[key], `${template}.${key} default`);
          assert.ok(values[key].length <= max, `${template}.${key} length`);
        }
      }
      for (const key of Object.keys(FRAME_TEXTS)) {
        assert.ok(labels[key], `frame.${key} label`);
      }
      assert.ok(defaults.frame.brand);
    });
  }
});
