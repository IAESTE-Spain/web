import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";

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

describe("request log", () => {
  it("leaves out query strings, which carry tokens", async () => {
    const log = mock.method(console, "log", () => undefined);
    try {
      const { app: logged } = createTestApp({ logRequests: true });
      await logged.request("/v1/unsubscribe?token=secret-token");
    } finally {
      log.mock.restore();
    }

    const lines = log.mock.calls.map((call) => String(call.arguments[0]));
    assert.equal(lines.length, 2);
    assert.ok(lines.every((line) => line.includes("/v1/unsubscribe")));
    assert.ok(lines.every((line) => !line.includes("secret-token")));
  });
});
