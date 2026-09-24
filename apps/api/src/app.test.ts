import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createTestApp } from "./test-support/app";

const { app } = createTestApp();

describe("GET /health", () => {
  it("reports ok", async () => {
    const res = await app.request("/health");

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "ok" });
  });
});

describe("unknown routes", () => {
  it("return a JSON 404", async () => {
    const res = await app.request("/nope");

    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: "not_found" });
  });
});
