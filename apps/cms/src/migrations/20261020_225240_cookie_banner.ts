import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_locales" ADD COLUMN "cookie_banner_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "cookie_banner_text" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_cookie_banner_title" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_cookie_banner_text" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_locales" DROP COLUMN "cookie_banner_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "cookie_banner_text";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_cookie_banner_title";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_cookie_banner_text";`)
}
