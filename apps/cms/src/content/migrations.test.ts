import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import type { ContentChanges } from "./types";
import {
  CONTENT_MIGRATION_SOURCE,
  isContentMigration,
  schemaMigrationRenames,
} from "./migration-file";

const dir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../migrations",
);

const migrations = readdirSync(dir)
  .filter((file) => file.endsWith(".ts") && file !== "index.ts")
  .map((file) => file.slice(0, -3));

/**
 * Every migration is either a schema migration, SQL written by
 * `payload migrate:create`, or a content migration written by
 * `pnpm content:create`. Content changes go through the content migration's
 * checks, which never overwrite what editors changed; a hand-written
 * Local API call in a migration would skip them.
 */
describe("migrations", () => {
  for (const name of migrations) {
    const source = readFileSync(path.join(dir, `${name}.ts`), "utf8");

    if (isContentMigration(name)) {
      it(`${name} is a content migration as content:create writes it`, () => {
        assert.equal(
          source,
          CONTENT_MIGRATION_SOURCE,
          "a content migration's source is never edited",
        );
        const data = path.join(dir, "content", `${name}.json`);
        assert.ok(
          existsSync(data),
          `${name} has no data file in migrations/content`,
        );
        const changes = JSON.parse(
          readFileSync(data, "utf8"),
        ) as ContentChanges;
        assert.ok(
          Array.isArray(changes.operations),
          "the data file lists operations",
        );
      });
    } else {
      it(`${name} changes the schema only`, () => {
        assert.doesNotMatch(
          source,
          /\b(payload|req)\s*\.\s*\w+/,
          "write content changes with `pnpm --filter @iaeste/cms content:create`, not in a schema migration",
        );
        assert.doesNotMatch(
          source,
          /^import (?!.*'@payloadcms\/db-postgres').*$/m,
          "a schema migration imports nothing else",
        );
      });
    }
  }

  it("schema migrations sort before every content migration", () => {
    assert.deepEqual(
      schemaMigrationRenames(migrations),
      [],
      "create schema migrations with `pnpm --filter @iaeste/cms migrate:create`, which renames them",
    );
  });

  it("names a late schema migration to run before the content migrations", () => {
    assert.deepEqual(
      schemaMigrationRenames([
        "20261211_195816_schema",
        "20261211_203100_content_seed",
        "20261212_222605_blocks",
        "20261213_090000_content_more",
      ]),
      [
        {
          from: "20261212_222605_blocks",
          to: "20261211_203059_20261212_222605_blocks",
        },
      ],
    );
  });

  it("only the newest schema migration has a snapshot", () => {
    const newest = migrations
      .filter((name) => !isContentMigration(name))
      .sort()
      .at(-1);
    assert.deepEqual(
      readdirSync(dir).filter((file) => file.endsWith(".json")),
      [`${newest}.json`],
      "create schema migrations with `pnpm --filter @iaeste/cms migrate:create`, which deletes the older snapshot",
    );
  });

  it("every content data file belongs to a content migration", () => {
    const contentDir = path.join(dir, "content");
    const data = existsSync(contentDir) ? readdirSync(contentDir) : [];
    for (const file of data) {
      assert.ok(
        migrations.includes(file.replace(/\.json$/, "")),
        `${file} has no migration`,
      );
    }
  });

  it("the index lists every migration", () => {
    const index = readFileSync(path.join(dir, "index.ts"), "utf8");
    for (const name of migrations) {
      assert.ok(
        index.includes(`name: '${name}'`),
        `${name} is missing from migrations/index.ts`,
      );
    }
  });
});
