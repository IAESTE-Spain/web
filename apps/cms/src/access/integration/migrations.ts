import assert from "node:assert/strict";
import { it } from "node:test";

import type { TestCms } from "./cms";
import { pendingMigrations } from "../../lib/pending-migrations";

/** What `/api/health` checks before it reports the CMS ready. */
export function pendingMigrationCases(cms: TestCms): void {
  it("lists a migration file only while it has no record", async () => {
    const { payload } = cms;
    assert.deepEqual(await pendingMigrations(payload), []);

    const { docs } = await payload.find({
      collection: "payload-migrations",
      sort: "-name",
      limit: 1,
      overrideAccess: true,
    });
    const [latest] = docs;
    assert.ok(latest?.name, "no migration has run");
    await payload.delete({
      collection: "payload-migrations",
      id: latest.id,
      overrideAccess: true,
    });
    try {
      assert.deepEqual(await pendingMigrations(payload), [latest.name]);
    } finally {
      await payload.create({
        collection: "payload-migrations",
        data: { name: latest.name, batch: latest.batch },
        overrideAccess: true,
      });
    }
    assert.deepEqual(await pendingMigrations(payload), []);
  });
}
