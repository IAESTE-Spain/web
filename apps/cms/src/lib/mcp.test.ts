import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PayloadRequest, SanitizedPermissions } from "payload";

import { mcpAccess, toolPermissions } from "./mcp";

const requestAs = (user: object | null) =>
  ({ user }) as unknown as PayloadRequest;

const editor = { id: 7, collection: "users", role: "editor" };

describe("MCP access", () => {
  it("offers a national editor every configured tool", () => {
    const tools = toolPermissions({
      collections: {
        posts: { fields: true, read: true, create: true, update: true },
        committees: { fields: true, read: true, update: true },
      },
      globals: { "site-settings": { fields: true, read: true, update: true } },
    });
    assert.deepEqual(tools.posts, { find: true, create: true, update: true });
    // Committees are read-only to agents whatever the user may do.
    assert.deepEqual(tools.committees, { find: true });
    assert.deepEqual(tools.siteSettings, { find: true, update: true });
  });

  it("leaves out what a committee editor's access refuses", () => {
    const scoped = { permission: true, where: { committee: { equals: 2 } } };
    const tools = toolPermissions({
      collections: {
        posts: { fields: true, read: scoped, create: true, update: scoped },
        faq: { fields: true, read: true },
      },
      globals: { home: { fields: true, read: true } },
    } as unknown as SanitizedPermissions);
    assert.deepEqual(tools.posts, { find: true, create: true, update: true });
    assert.deepEqual(tools.faq, { find: true, create: false, update: false });
    assert.deepEqual(tools.home, { find: true, update: false });
    assert.deepEqual(tools.tags, { find: false, create: false, update: false });
  });

  it("refuses a session cookie and an anonymous request", async () => {
    await assert.rejects(
      mcpAccess(requestAs({ ...editor, _strategy: "session" })),
    );
    await assert.rejects(mcpAccess(requestAs(null)));
  });
});
