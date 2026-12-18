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

/** `20261211_153000`, the timestamp Payload starts a migration name with. */
function stamp(at: Date): string {
  const [date = "", time = ""] = at.toISOString().split("T");
  return `${date.replace(/\D/g, "")}_${time.split(".")[0]?.replace(/\D/g, "") ?? ""}`;
}

/** `20261211_153000_content_<name>`, in the format Payload names its own. */
export function contentMigrationName(name: string, now = new Date()): string {
  return `${stamp(now)}_content_${name.replace(/\W/g, "_")}`;
}

/**
 * The renames that put every schema migration before the first content
 * migration. Payload runs migrations in name order, and a content migration
 * writes through the Local API with the current schema, so on a fresh
 * database a schema migration named after it would not have run yet. A
 * schema migration that sorts too late gets the first content migration's
 * timestamp less one second in front of its own name, which keeps schema
 * migrations in the order they were created.
 */
export function schemaMigrationRenames(
  names: readonly string[],
): { from: string; to: string }[] {
  const sorted = [...names].sort();
  const first = sorted.find(isContentMigration);
  const iso = first?.replace(
    /^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2}).*$/,
    "$1-$2-$3T$4:$5:$6Z",
  );
  if (!first || !iso) return [];
  const before = stamp(new Date(Date.parse(iso) - 1000));
  return sorted
    .filter((name) => !isContentMigration(name) && name > first)
    .map((name) => ({ from: name, to: `${before}_${name}` }));
}
