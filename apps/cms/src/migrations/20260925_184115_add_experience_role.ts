import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experiences_locales" ADD COLUMN "role" varchar;
  ALTER TABLE "_experiences_v_locales" ADD COLUMN "version_role" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experiences_locales" DROP COLUMN "role";
  ALTER TABLE "_experiences_v_locales" DROP COLUMN "version_role";`)
}
