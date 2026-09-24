import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { computeCompleteness, isFilled } from "./completeness";

const richText = (text: string) => ({
  root: {
    children: [{ type: "paragraph", children: [{ type: "text", text }] }],
  },
});

describe("computeCompleteness", () => {
  it("counts filled localised fields per locale, including nested ones", () => {
    const doc = {
      title: { es: "Hola", en: "Hello" },
      excerpt: { es: "Resumen", en: "   " },
      hero: { heading: { es: "Título" } },
      body: { es: richText("Texto"), en: richText("") },
    };
    const fields = [
      { path: "title", label: "título" },
      { path: "excerpt", label: "resumen" },
      { path: "hero.heading", label: "cabecera" },
      { path: "body", label: "texto" },
    ];

    assert.deepEqual(computeCompleteness(doc, fields, ["es", "en"]), [
      { locale: "es", filled: 4, total: 4, missing: [] },
      {
        locale: "en",
        filled: 1,
        total: 4,
        missing: ["resumen", "cabecera", "texto"],
      },
    ]);
  });

  it("treats an upload inside rich text as content", () => {
    assert.ok(isFilled({ root: { children: [{ type: "upload" }] } }));
    assert.ok(!isFilled(null));
    assert.ok(!isFilled([]));
  });
});
