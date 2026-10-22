import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand_locales" ADD COLUMN "tools_covers_title" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "tools_covers_body" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "tools_covers_cta" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "covers_page_heading" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "covers_page_lead" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_tools_covers_title" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_tools_covers_body" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_tools_covers_cta" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_covers_page_heading" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_covers_page_lead" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand_locales" DROP COLUMN "tools_covers_title";
  ALTER TABLE "brand_locales" DROP COLUMN "tools_covers_body";
  ALTER TABLE "brand_locales" DROP COLUMN "tools_covers_cta";
  ALTER TABLE "brand_locales" DROP COLUMN "covers_page_heading";
  ALTER TABLE "brand_locales" DROP COLUMN "covers_page_lead";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_tools_covers_title";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_tools_covers_body";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_tools_covers_cta";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_covers_page_heading";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_covers_page_lead";`)
}
