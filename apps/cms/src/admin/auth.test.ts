import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { authorize, canDeleteLeads } from "./auth";
import {
  administrator,
  committeeEditor,
  editor,
} from "./test-support/fake-api";

describe("authorize", () => {
  it("rejects a missing session", () => {
    const result = authorize(null, "staff");
    assert.equal(result.ok, false);
    assert.equal(result.error.code, "unauthenticated");
  });

  it("lets editors and administrators read", () => {
    assert.equal(authorize(editor, "staff").ok, true);
    assert.equal(authorize(administrator, "staff").ok, true);
  });

  it("lets committee editors see leads, not broadcasts", () => {
    const result = authorize(committeeEditor, "staff");
    assert.equal(!result.ok && result.error.code, "forbidden");
    assert.equal(authorize(committeeEditor, "leads").ok, true);
    assert.equal(authorize(editor, "leads").ok, true);
    assert.equal(canDeleteLeads(committeeEditor), false);
  });

  it("keeps administrator actions from editors", () => {
    const result = authorize(editor, "administrator");
    assert.equal(!result.ok && result.error.code, "forbidden");
    assert.equal(authorize(administrator, "administrator").ok, true);
  });

  it("rejects a user without a known role", () => {
    const user = { id: 3, email: "x@example.com", committee: 7 };
    for (const permission of ["leads", "staff"] as const) {
      const result = authorize(user, permission);
      assert.equal(!result.ok && result.error.code, "forbidden");
    }
  });

  it("only administrators may delete leads", () => {
    assert.equal(canDeleteLeads(administrator), true);
    assert.equal(canDeleteLeads(editor), false);
    assert.equal(canDeleteLeads(null), false);
  });
});
