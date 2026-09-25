import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_stats" DROP COLUMN "source_url";
  ALTER TABLE "home_stats" DROP COLUMN "as_of";
  ALTER TABLE "home_stats_locales" DROP COLUMN "source";
  ALTER TABLE "_home_v_version_stats" DROP COLUMN "source_url";
  ALTER TABLE "_home_v_version_stats" DROP COLUMN "as_of";
  ALTER TABLE "_home_v_version_stats_locales" DROP COLUMN "source";
  ALTER TABLE "about_stats" DROP COLUMN "source_url";
  ALTER TABLE "about_stats" DROP COLUMN "as_of";
  ALTER TABLE "about_stats_locales" DROP COLUMN "source";
  ALTER TABLE "_about_v_version_stats" DROP COLUMN "source_url";
  ALTER TABLE "_about_v_version_stats" DROP COLUMN "as_of";
  ALTER TABLE "_about_v_version_stats_locales" DROP COLUMN "source";
  ALTER TABLE "students_stats" DROP COLUMN "source_url";
  ALTER TABLE "students_stats" DROP COLUMN "as_of";
  ALTER TABLE "students_stats_locales" DROP COLUMN "source";
  ALTER TABLE "_students_v_version_stats" DROP COLUMN "source_url";
  ALTER TABLE "_students_v_version_stats" DROP COLUMN "as_of";
  ALTER TABLE "_students_v_version_stats_locales" DROP COLUMN "source";
  ALTER TABLE "companies_stats" DROP COLUMN "source_url";
  ALTER TABLE "companies_stats" DROP COLUMN "as_of";
  ALTER TABLE "companies_stats_locales" DROP COLUMN "source";
  ALTER TABLE "_companies_v_version_stats" DROP COLUMN "source_url";
  ALTER TABLE "_companies_v_version_stats" DROP COLUMN "as_of";
  ALTER TABLE "_companies_v_version_stats_locales" DROP COLUMN "source";
  ALTER TABLE "universities_stats" DROP COLUMN "source_url";
  ALTER TABLE "universities_stats" DROP COLUMN "as_of";
  ALTER TABLE "universities_stats_locales" DROP COLUMN "source";
  ALTER TABLE "_universities_v_version_stats" DROP COLUMN "source_url";
  ALTER TABLE "_universities_v_version_stats" DROP COLUMN "as_of";
  ALTER TABLE "_universities_v_version_stats_locales" DROP COLUMN "source";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "home_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "home_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "_home_v_version_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "_home_v_version_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "_home_v_version_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "about_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "about_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "about_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "_about_v_version_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "_about_v_version_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "_about_v_version_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "students_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "students_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "students_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "_students_v_version_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "_students_v_version_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "_students_v_version_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "companies_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "companies_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "companies_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "_companies_v_version_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "_companies_v_version_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "_companies_v_version_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "universities_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "universities_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "universities_stats_locales" ADD COLUMN "source" varchar;
  ALTER TABLE "_universities_v_version_stats" ADD COLUMN "source_url" varchar;
  ALTER TABLE "_universities_v_version_stats" ADD COLUMN "as_of" timestamp(3) with time zone;
  ALTER TABLE "_universities_v_version_stats_locales" ADD COLUMN "source" varchar;`)
}
