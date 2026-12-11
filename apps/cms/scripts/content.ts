/**
 * Keeps the content migrations in step with `@iaeste/content-seed`.
 *
 *   pnpm --filter @iaeste/cms content:check
 *   pnpm --filter @iaeste/cms content:create <name>
 *
 * Both build two databases one after the other on `CMS_TEST_DATABASE_URL`:
 * one by running every migration, the other by running the schema
 * migrations and writing `@iaeste/content-seed` into it. `check` fails when
 * they differ. `create` writes a content migration that turns the first into
 * the second. The database's tables are dropped, so it must be a throwaway
 * one on this machine.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Payload } from "payload";
import { createLocalReq, writeMigrationIndex } from "payload";

import { env } from "@iaeste/env/test";

import type { ContentChanges, ContentOperation } from "../src/content/types";
import { configureContentMigrations } from "../src/content/apply";
import { contentCollections } from "../src/content/collections";
import { diffSnapshots } from "../src/content/diff";
import {
  CONTENT_MIGRATION_SOURCE,
  contentMigrationName,
} from "../src/content/migration-file";
import { isEmptyDatabase, readSnapshot } from "../src/content/snapshot";
import { startLocalPayload, stopLocalPayload } from "../src/lib/local-payload";
import { isLocalDatabase } from "../src/seed/local-database";
import { seedStartingContent } from "../src/seed/starting-content";

const MIGRATIONS_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/migrations",
);

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function describe(op: ContentOperation): string[] {
  if (op.op !== "update") return [`  ${op.op} ${op.collection} «${op.key}»`];
  const target =
    "global" in op.target
      ? `global ${op.target.global}`
      : `${op.target.collection} «${op.target.key}»`;
  return op.changes.map((change) => `  update ${target}: ${change.path}`);
}

/** Uploads of the first database would otherwise make the second rename its files. */
async function emptyDir(dir: string) {
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
}

async function compare(
  payload: Payload,
  mediaDir: string,
): Promise<ContentChanges> {
  const req = await createLocalReq(
    { context: { skipRevalidation: true } },
    payload,
  );

  configureContentMigrations({ enabled: true, revalidate: false });
  await payload.db.migrateFresh({ forceAcceptWarning: true });
  const migrated = await readSnapshot(payload, req);
  const migratedIsEmpty = await isEmptyDatabase(payload, req);

  configureContentMigrations({ enabled: false });
  await emptyDir(mediaDir);
  await payload.db.migrateFresh({ forceAcceptWarning: true });
  await seedStartingContent(payload, req);
  const seeded = await readSnapshot(payload, req);

  return diffSnapshots(
    migrated,
    seeded,
    contentCollections.map(({ slug }) => slug),
    migratedIsEmpty,
  );
}

const [command, name] = process.argv.slice(2);
if (command !== "check" && !(command === "create" && name)) {
  fail("Usage: content.ts check | content.ts create <name>");
}
const databaseUrl = env.CMS_TEST_DATABASE_URL;
if (!databaseUrl) {
  fail(
    "Set CMS_TEST_DATABASE_URL to a throwaway database on this machine: this command drops its tables.",
  );
}
if (!isLocalDatabase(databaseUrl)) {
  fail(
    "CMS_TEST_DATABASE_URL must be on this machine: this command drops its tables.",
  );
}

const mediaDir = await mkdtemp(path.join(os.tmpdir(), "iaeste-content-"));
const payload = await startLocalPayload(databaseUrl, mediaDir);
let changes: ContentChanges;
try {
  changes = await compare(payload, mediaDir);
} finally {
  await stopLocalPayload(payload);
  await rm(mediaDir, { recursive: true, force: true });
}

const lines = changes.operations.flatMap(describe);
if (command === "check") {
  if (lines.length === 0) {
    console.log("The content migrations match @iaeste/content-seed.");
    process.exit(0);
  }
  fail(
    [
      "@iaeste/content-seed and the content migrations differ:",
      ...lines.slice(0, 50),
      ...(lines.length > 50 ? [`  … and ${lines.length - 50} more`] : []),
      "Run `pnpm --filter @iaeste/cms content:create <name>` and commit the files it writes.",
    ].join("\n"),
  );
}

if (lines.length === 0) {
  console.log(
    "Nothing to migrate: the content migrations already match @iaeste/content-seed.",
  );
  process.exit(0);
}
const file = contentMigrationName(name ?? "content");
mkdirSync(path.join(MIGRATIONS_DIR, "content"), { recursive: true });
writeFileSync(
  path.join(MIGRATIONS_DIR, `${file}.ts`),
  CONTENT_MIGRATION_SOURCE,
);
writeFileSync(
  path.join(MIGRATIONS_DIR, "content", `${file}.json`),
  `${JSON.stringify(changes, null, 2)}\n`,
);
writeMigrationIndex({ migrationsDir: MIGRATIONS_DIR });
console.log(
  [
    `Wrote src/migrations/${file}.ts with ${lines.length} changes:`,
    ...lines.slice(0, 50),
  ].join("\n"),
);
process.exit(0);
