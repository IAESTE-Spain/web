/**
 * Content migrations are files in `src/migrations` named
 * `<date>_<time>_content_<name>.ts`, all with exactly this source, and a data
 * file `src/migrations/content/<same name>.json` with the changes.
 * `pnpm content:create` writes both; `migrations.test.ts` refuses any other
 * kind of data change in a migration.
 */
export const CONTENT_MIGRATION_SOURCE = `import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

import { applyContentMigration } from "../content/apply";

// Written by \`pnpm --filter @iaeste/cms content:create\`. The changes are in
// ./content/<this file's name>.json. Never edit either file once merged.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyContentMigration(payload, req, import.meta.url);
}

// Content is not taken back: editors may have built on it since.
export async function down(_args: MigrateDownArgs): Promise<void> {}
`;

const CONTENT_MIGRATION = /^\d{8}_\d{6}_content_\w+$/;

export function isContentMigration(name: string): boolean {
  return CONTENT_MIGRATION.test(name);
}

/** `20261211_153000_content_<name>`, in the format Payload names its own. */
export function contentMigrationName(name: string, now = new Date()): string {
  const [date = "", time = ""] = now.toISOString().split("T");
  const stamp = `${date.replace(/\D/g, "")}_${time.split(".")[0]?.replace(/\D/g, "") ?? ""}`;
  return `${stamp}_content_${name.replace(/\W/g, "_")}`;
}
