import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_experiences_kind" AS ENUM('internship', 'volunteer');
  CREATE TYPE "public"."enum__experiences_v_version_kind" AS ENUM('internship', 'volunteer');
  ALTER TABLE "experiences" ADD COLUMN "kind" "enum_experiences_kind" DEFAULT 'internship';
  ALTER TABLE "_experiences_v" ADD COLUMN "version_kind" "enum__experiences_v_version_kind" DEFAULT 'internship';`)

  // The stories about volunteering in Spain.
  await db.execute(sql`
  UPDATE "experiences" SET "kind" = 'volunteer' WHERE "id" IN (
    SELECT "_parent_id" FROM "experiences_locales" WHERE "_locale" = 'es' AND "slug" IN (
      'irene-siete-anos-en-iaeste', 'poyatos-marketing-en-iaeste', 'javi-la-voz-del-grupo',
      'naty-grupos-de-trabajo', 'blanca-una-via-para-crecer', 'xosep-una-decision-en-segundo'
    )
  );
  UPDATE "_experiences_v" SET "version_kind" = 'volunteer' WHERE "parent_id" IN (
    SELECT "id" FROM "experiences" WHERE "kind" = 'volunteer'
  );`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experiences" DROP COLUMN "kind";
  ALTER TABLE "_experiences_v" DROP COLUMN "version_kind";
  DROP TYPE "public"."enum_experiences_kind";
  DROP TYPE "public"."enum__experiences_v_version_kind";`)
}
