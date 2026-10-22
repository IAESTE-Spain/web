import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { fillBlanks, withRowIds } from "./localize";

describe("withRowIds", () => {
  it("copies row ids from the stored document, including nested rows", () => {
    const stored = {
      hero: { heading: "Hola" },
      steps: [
        { id: "a", title: "Uno", tags: [{ id: "t1", name: "x" }] },
        { id: "b", title: "Dos" },
      ],
    };
    const english = {
      hero: { heading: "Hello" },
      steps: [{ title: "One", tags: [{ name: "y" }] }, { title: "Two" }],
    };
    assert.deepEqual(withRowIds(english, stored), {
      hero: { heading: "Hello" },
      steps: [
        { id: "a", title: "One", tags: [{ id: "t1", name: "y" }] },
        { id: "b", title: "Two" },
      ],
    });
  });

  it("leaves extra rows without an id and rich text untouched", () => {
    const body = { root: { children: [{ type: "paragraph" }] } };
    assert.deepEqual(
      withRowIds(
        { items: [{ title: "A" }, { title: "B" }], body },
        {
          items: [{ id: "1" }],
          body: { root: { children: [] } },
        },
      ),
      { items: [{ id: "1", title: "A" }, { title: "B" }], body },
    );
  });
});

describe("fillBlanks", () => {
  it("fills missing, null and empty fields and keeps what was written", () => {
    const stored = {
      hero: { heading: "Editada", lead: null },
      tools: { posts: { title: "Posts" }, covers: { title: "" } },
      steps: [{ id: "a", title: "Uno" }],
    };
    const seed = {
      hero: { heading: "Semilla", lead: "Entrada" },
      tools: {
        posts: { title: "Otro" },
        covers: { title: "Portadas", body: "Texto" },
      },
      steps: [{ title: "Semilla" }, { title: "Dos" }],
      coversPage: { heading: "Portadas" },
    };
    assert.deepEqual(fillBlanks(stored, seed), {
      hero: { heading: "Editada", lead: "Entrada" },
      tools: {
        posts: { title: "Posts" },
        covers: { title: "Portadas", body: "Texto" },
      },
      steps: [{ id: "a", title: "Uno" }],
      coversPage: { heading: "Portadas" },
    });
  });
});
