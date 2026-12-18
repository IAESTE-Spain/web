/**
 * `payload migrate:create`, then renames the new schema migration so it
 * runs before the content migrations (`schemaMigrationRenames`), deletes the
 * schema snapshot it supersedes and rewrites the migration index.
 *
 *   pnpm --filter @iaeste/cms migrate:create <name>
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeMigrationIndex } from "payload";

import { schemaMigrationRenames } from "../src/content/migration-file";

const dir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/migrations",
);

execFileSync("payload", ["migrate:create", ...process.argv.slice(2)], {
  stdio: "inherit",
});

const names = readdirSync(dir)
  .filter((file) => file.endsWith(".ts") && file !== "index.ts")
  .map((file) => file.slice(0, -3));
for (const { from, to } of schemaMigrationRenames(names)) {
  for (const extension of [".ts", ".json"]) {
    const source = path.join(dir, `${from}${extension}`);
    if (existsSync(source))
      renameSync(source, path.join(dir, `${to}${extension}`));
  }
  console.log(
    `Renamed ${from} to ${to}, to run before the content migrations.`,
  );
}

// Payload compares the config with the newest snapshot and reads no other.
// With the older one gone, git shows the new one as a rename, so a diff holds
// the schema's changes instead of the whole schema.
const snapshots = readdirSync(dir)
  .filter((file) => file.endsWith(".json"))
  .sort();
for (const file of snapshots.slice(0, -1)) rmSync(path.join(dir, file));

writeMigrationIndex({ migrationsDir: dir });
