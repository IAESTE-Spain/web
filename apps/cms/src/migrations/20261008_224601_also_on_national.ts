import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experiences" ADD COLUMN "also_on_national" boolean DEFAULT false;
  ALTER TABLE "_experiences_v" ADD COLUMN "version_also_on_national" boolean DEFAULT false;
  ALTER TABLE "events" ADD COLUMN "also_on_national" boolean DEFAULT false;
  ALTER TABLE "_events_v" ADD COLUMN "version_also_on_national" boolean DEFAULT false;`)

  // Committee events and experiences listed on iaeste.es before they needed
  // the box ticked keep showing there.
  await db.execute(sql`
  UPDATE "experiences" SET "also_on_national" = true WHERE "committee_id" IS NOT NULL;
  UPDATE "_experiences_v" SET "version_also_on_national" = true WHERE "version_committee_id" IS NOT NULL;
  UPDATE "events" SET "also_on_national" = true WHERE "committee_id" IS NOT NULL;
  UPDATE "_events_v" SET "version_also_on_national" = true WHERE "version_committee_id" IS NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experiences" DROP COLUMN "also_on_national";
  ALTER TABLE "_experiences_v" DROP COLUMN "version_also_on_national";
  ALTER TABLE "events" DROP COLUMN "also_on_national";
  ALTER TABLE "_events_v" DROP COLUMN "version_also_on_national";`)
}
