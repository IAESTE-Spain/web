import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createApp } from "./app";

const app = createApp({
  corsOrigins: ["http://localhost:3000"],
  logRequests: false,
});

describe("GET /health", () => {
  it("reports ok", async () => {
    const res = await app.request("/health");

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "ok" });
  });
});

describe("POST /v1/leads", () => {
  it("rejects an invalid body with the shared error shape", async () => {
    const res = await app.request("/v1/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "not-an-email" }),
    });
    const body = (await res.json()) as { error: string; issues: unknown[] };

    assert.equal(res.status, 400);
    assert.equal(body.error, "invalid_request");
    assert.ok(body.issues.length > 0);
  });
});

describe("unknown routes", () => {
  it("return a JSON 404", async () => {
    const res = await app.request("/nope");

    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: "not_found" });
  });
});
