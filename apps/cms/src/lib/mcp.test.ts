import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PayloadRequest } from "payload";

import { mcpAccess } from "./mcp";

const requestAs = (user: object | null) =>
  ({ user }) as unknown as PayloadRequest;

const editor = { id: 7, collection: "users", role: "editor" };

describe("MCP access", () => {
  it("acts as the user whose API key signed the request", () => {
    const settings = mcpAccess(requestAs({ ...editor, _strategy: "api-key" }));
    assert.equal(settings.user.id, 7);
    assert.deepEqual(settings.posts, {
      find: true,
      create: true,
      update: true,
    });
    assert.deepEqual(settings.siteSettings, { find: true, update: true });
    assert.deepEqual(settings.committees, { find: true });
  });

  it("refuses a session cookie and an anonymous request", () => {
    assert.throws(() =>
      mcpAccess(requestAs({ ...editor, _strategy: "session" })),
    );
    assert.throws(() => mcpAccess(requestAs(null)));
  });
});
