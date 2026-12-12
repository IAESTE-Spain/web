/**
 * `payload migrate:create`, then renames the new schema migration so it
 * runs before the content migrations (`schemaMigrationRenames`) and rewrites
 * the migration index.
 *
 *   pnpm --filter @iaeste/cms migrate:create <name>
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, renameSync } from "node:fs";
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
writeMigrationIndex({ migrationsDir: dir });
