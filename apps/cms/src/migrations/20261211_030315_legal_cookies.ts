import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "legal" ADD COLUMN "cookies_updated_on" timestamp(3) with time zone;
  ALTER TABLE "legal_locales" ADD COLUMN "cookies_title" varchar;
  ALTER TABLE "legal_locales" ADD COLUMN "cookies_body" jsonb;
  ALTER TABLE "_legal_v" ADD COLUMN "version_cookies_updated_on" timestamp(3) with time zone;
  ALTER TABLE "_legal_v_locales" ADD COLUMN "version_cookies_title" varchar;
  ALTER TABLE "_legal_v_locales" ADD COLUMN "version_cookies_body" jsonb;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "legal" DROP COLUMN "cookies_updated_on";
  ALTER TABLE "legal_locales" DROP COLUMN "cookies_title";
  ALTER TABLE "legal_locales" DROP COLUMN "cookies_body";
  ALTER TABLE "_legal_v" DROP COLUMN "version_cookies_updated_on";
  ALTER TABLE "_legal_v_locales" DROP COLUMN "version_cookies_title";
  ALTER TABLE "_legal_v_locales" DROP COLUMN "version_cookies_body";`)
}
