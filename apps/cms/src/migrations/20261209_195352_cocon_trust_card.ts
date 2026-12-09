import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon_locales" ADD COLUMN "policies_contact_title" varchar;
  ALTER TABLE "cocon_locales" ADD COLUMN "policies_contact_description" varchar;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_policies_contact_title" varchar;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_policies_contact_description" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon_locales" DROP COLUMN "policies_contact_title";
  ALTER TABLE "cocon_locales" DROP COLUMN "policies_contact_description";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_policies_contact_title";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_policies_contact_description";`)
}
