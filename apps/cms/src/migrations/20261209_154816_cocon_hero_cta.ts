import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_cocon_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_cocon_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__cocon_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__cocon_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  ALTER TABLE "cocon" ADD COLUMN "hero_primary_cta_type" "enum_cocon_hero_primary_cta_type" DEFAULT 'internal';
  ALTER TABLE "cocon" ADD COLUMN "hero_primary_cta_page" "enum_cocon_hero_primary_cta_page";
  ALTER TABLE "cocon" ADD COLUMN "hero_primary_cta_url" varchar;
  ALTER TABLE "cocon_locales" ADD COLUMN "hero_primary_cta_label" varchar;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_hero_primary_cta_type" "enum__cocon_v_version_hero_primary_cta_type" DEFAULT 'internal';
  ALTER TABLE "_cocon_v" ADD COLUMN "version_hero_primary_cta_page" "enum__cocon_v_version_hero_primary_cta_page";
  ALTER TABLE "_cocon_v" ADD COLUMN "version_hero_primary_cta_url" varchar;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_hero_primary_cta_label" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon" DROP COLUMN "hero_primary_cta_type";
  ALTER TABLE "cocon" DROP COLUMN "hero_primary_cta_page";
  ALTER TABLE "cocon" DROP COLUMN "hero_primary_cta_url";
  ALTER TABLE "cocon_locales" DROP COLUMN "hero_primary_cta_label";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_hero_primary_cta_type";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_hero_primary_cta_page";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_hero_primary_cta_url";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_hero_primary_cta_label";
  DROP TYPE "public"."enum_cocon_hero_primary_cta_type";
  DROP TYPE "public"."enum_cocon_hero_primary_cta_page";
  DROP TYPE "public"."enum__cocon_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__cocon_v_version_hero_primary_cta_page";`)
}
