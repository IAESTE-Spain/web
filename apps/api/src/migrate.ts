import path from "node:path";
import { fileURLToPath } from "node:url";

import { migrateDatabase } from "@iaeste/db/migrate";
import { env } from "@iaeste/env/db";

/**
 * Container entrypoint step: applies pending migrations, then exits. Run it
 * before `server.js`; see `apps/api/AGENTS.md`.
 *
 * The folder is resolved from this file, which sits at the same depth in
 * `src/` (development) and `dist/` (build), so both find
 * `packages/db/drizzle`.
 */
const migrationsFolder = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../packages/db/drizzle",
);

try {
  await migrateDatabase(env.DATABASE_URL, migrationsFolder);
  console.log("[migrate] database schema is current");
} catch (error) {
  console.error("[migrate] failed", error);
  process.exitCode = 1;
}
