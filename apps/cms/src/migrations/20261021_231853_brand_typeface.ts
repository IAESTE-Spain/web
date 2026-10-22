import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand_locales" ADD COLUMN "type_typeface_title" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "type_typeface_body" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_type_typeface_title" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_type_typeface_body" varchar;
  ALTER TABLE "brand_locales" DROP COLUMN "type_geist_title";
  ALTER TABLE "brand_locales" DROP COLUMN "type_geist_body";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_type_geist_title";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_type_geist_body";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand_locales" ADD COLUMN "type_geist_title" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "type_geist_body" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_type_geist_title" varchar;
  ALTER TABLE "_brand_v_locales" ADD COLUMN "version_type_geist_body" varchar;
  ALTER TABLE "brand_locales" DROP COLUMN "type_typeface_title";
  ALTER TABLE "brand_locales" DROP COLUMN "type_typeface_body";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_type_typeface_title";
  ALTER TABLE "_brand_v_locales" DROP COLUMN "version_type_typeface_body";`)
}
