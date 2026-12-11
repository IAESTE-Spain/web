import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

import { applyContentMigration } from "../content/apply";

// Written by `pnpm --filter @iaeste/cms content:create`. The changes are in
// ./content/<this file's name>.json. Never edit either file once merged.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyContentMigration(payload, req, import.meta.url);
}

// Content is not taken back: editors may have built on it since.
export async function down(_args: MigrateDownArgs): Promise<void> {}
