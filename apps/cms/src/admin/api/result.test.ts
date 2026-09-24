import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { describeFailure, reach } from "./result";

describe("describeFailure", () => {
  it("explains a rejected service token", () => {
    const error = describeFailure(401, { error: "unauthorized" });
    assert.equal(error.code, "api_unauthorized");
    assert.match(error.message, /API_ADMIN_TOKEN/);
  });

  it("maps not found and not draft", () => {
    assert.equal(
      describeFailure(404, { error: "not_found" }).code,
      "not_found",
    );
    assert.equal(
      describeFailure(409, { error: "not_draft" }).code,
      "not_draft",
    );
  });

  it("lists validation issues", () => {
    const error = describeFailure(400, {
      error: "invalid_request",
      issues: [{ path: ["subject"], message: "Too long" }],
    });
    assert.equal(error.code, "invalid_request");
    assert.match(error.message, /subject: Too long/);
  });

  it("passes on the email provider's reason", () => {
    const error = describeFailure(502, {
      error: "email_failed",
      detail: "domain not verified",
    });
    assert.equal(error.code, "email_failed");
    assert.match(error.message, /domain not verified/);
  });

  it("falls back for anything else", () => {
    assert.equal(describeFailure(500, null).code, "unexpected");
    assert.equal(describeFailure(503, "<html>").code, "unexpected");
  });
});

describe("reach", () => {
  it("turns a network failure into an unreachable result", async () => {
    const result = await reach(() =>
      Promise.reject(new TypeError("fetch failed")),
    );
    assert.equal(!result.ok && result.error.code, "unreachable");
    assert.match(!result.ok ? result.error.message : "", /API_INTERNAL_URL/);
  });

  it("returns the response otherwise", async () => {
    const result = await reach(() => Promise.resolve(42));
    assert.deepEqual(result, { ok: true, data: 42 });
  });
});
