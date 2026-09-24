import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  applyPlaceholders,
  broadcastDraftSchema,
  broadcastFiltersSchema,
  findUnknownPlaceholders,
} from "./broadcast";

const values = { name: "Ana", city: "Soria", university: "UVa" };

describe("placeholders", () => {
  it("fills in known placeholders, with or without spaces", () => {
    assert.equal(
      applyPlaceholders(
        "Hola {{name}}, de {{ city }} ({{university}})",
        values,
      ),
      "Hola Ana, de Soria (UVa)",
    );
  });

  it("escapes values but not the surrounding text", () => {
    assert.equal(
      applyPlaceholders("*{{name}}*", { ...values, name: "A*B" }, (value) =>
        value.replace(/\*/g, "\\*"),
      ),
      "*A\\*B*",
    );
  });

  it("leaves unknown placeholders alone and reports each once", () => {
    const text = "{{nombre}} {{name}} {{nombre}} {{email}}";

    assert.equal(
      applyPlaceholders(text, values),
      "{{nombre}} Ana {{nombre}} {{email}}",
    );
    assert.deepEqual(findUnknownPlaceholders(text), ["nombre", "email"]);
  });
});

describe("broadcastDraftSchema", () => {
  it("accepts a draft and defaults the filters", () => {
    const draft = broadcastDraftSchema.parse({
      subject: " Hola {{name}} ",
      body: "Texto",
    });

    assert.equal(draft.subject, "Hola {{name}}");
    assert.deepEqual(draft.filters, {});
  });

  it("names unknown placeholders in the subject or body", () => {
    const result = broadcastDraftSchema.safeParse({
      subject: "Hola",
      body: "Hola {{nombre}}",
    });

    assert.ok(!result.success);
    const issue = result.error.issues.at(0);
    assert.deepEqual(issue?.path, ["body"]);
    assert.match(issue.message, /\{\{nombre\}\}/);
  });

  it("does not let a broadcast target a lead status", () => {
    const filters = broadcastFiltersSchema.parse({
      status: "pending",
      city: "Soria",
    });

    assert.deepEqual(filters, { city: ["Soria"] });
  });
});
