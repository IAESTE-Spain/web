import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { Payload } from "payload";
import { BasePayload, Forbidden, NotFound } from "payload";

import type { User } from "../../payload-types";
import type { Fixtures } from "./fixtures";
import { seedFixtures } from "./fixtures";

/** The signed-in users the fixtures create. */
export type Actor = "admin" | "national" | "editorA" | "editorB";

/** A user as Payload puts it on `req.user` after a login. */
export type SessionUser = User & { collection: "users" };

/** Saves made by the tests never call the public site. */
const context = { skipRevalidation: true };

/**
 * The CMS with its real configuration on a throwaway database, uploads in a
 * temporary directory, and the fixtures from `./fixtures.ts`. Every start
 * drops the database's tables and runs the migrations, so the tests see the
 * schema production has.
 */
export class TestCms {
  #payload: Payload | undefined;
  #fixtures: Fixtures | undefined;
  #mediaDir: string | undefined;

  async start(databaseUrl: string): Promise<void> {
    this.#mediaDir = await mkdtemp(path.join(os.tmpdir(), "iaeste-cms-"));
    // Imported here so a skipped run never builds the configuration.
    const { createConfig } = await import("../../payload.config");
    const config = await createConfig({
      databaseUrl,
      mediaDir: this.#mediaDir,
      generateTypes: false,
    });
    // `getPayload` would also connect to the Next.js dev server's HMR socket.
    const payload = await new BasePayload().init({
      config,
      disableDBConnect: true,
    });
    payload.logger.level = "warn";

    // The adapter's own pool keeps one client checked out for good, so it
    // could never be ended and the test process would not exit. `connect()`
    // uses a pool that is already there as it is.
    const { pg } = payload.db;
    assert.ok(pg, "the Postgres adapter has no pg module");
    payload.db.pool = new pg.Pool(payload.db.poolOptions);
    await payload.db.connect?.();

    await payload.db.migrateFresh({ forceAcceptWarning: true });
    this.#payload = payload;
    this.#fixtures = await seedFixtures(payload, this.system);
  }

  async stop(): Promise<void> {
    const payload = this.#payload;
    if (payload) {
      await payload.destroy();
      await payload.db.pool.end();
    }
    if (this.#mediaDir) {
      await rm(this.#mediaDir, { recursive: true, force: true });
    }
  }

  get payload(): Payload {
    assert.ok(this.#payload, "TestCms has not started");
    return this.#payload;
  }

  get fixtures(): Fixtures {
    assert.ok(this.#fixtures, "TestCms has not started");
    return this.#fixtures;
  }

  user(actor: Actor): SessionUser {
    return this.fixtures.users[actor];
  }

  /** Local API options for a request by `actor`, with access control on. */
  as(actor: Actor | "anonymous") {
    return {
      overrideAccess: false,
      context,
      user: actor === "anonymous" ? undefined : this.user(actor),
    } as const;
  }

  /** Local API options that skip access control, for setup and checks. */
  readonly system = { overrideAccess: true, context } as const;
}

/** Sorted ids, for comparing result sets. */
export function idsOf(docs: readonly { id: number }[]): number[] {
  return docs.map((doc) => doc.id).sort((a, b) => a - b);
}

/** The id of a document's committee, or null for the national office. */
export function committeeOfDoc(doc: { committee?: unknown }): unknown {
  const { committee } = doc;
  return typeof committee === "object" && committee !== null
    ? (committee as { id: unknown }).id
    : (committee ?? null);
}

/** Rejects because access control refused the request. */
export async function assertForbidden(operation: Promise<unknown>) {
  await assert.rejects(operation, Forbidden);
}

/** Rejects because the document is outside what the user may read. */
export async function assertNotFound(operation: Promise<unknown>) {
  await assert.rejects(operation, NotFound);
}
