import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon" ADD COLUMN "policies_contact_name" varchar;
  ALTER TABLE "cocon" ADD COLUMN "policies_contact_phone" varchar;
  ALTER TABLE "cocon" ADD COLUMN "policies_contact_email" varchar;
  ALTER TABLE "cocon" ADD COLUMN "policies_contact_photo_id" integer;
  ALTER TABLE "cocon_locales" ADD COLUMN "policies_contact_role" varchar;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_policies_contact_name" varchar;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_policies_contact_phone" varchar;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_policies_contact_email" varchar;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_policies_contact_photo_id" integer;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_policies_contact_role" varchar;
  ALTER TABLE "cocon" ADD CONSTRAINT "cocon_policies_contact_photo_id_media_id_fk" FOREIGN KEY ("policies_contact_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v" ADD CONSTRAINT "_cocon_v_version_policies_contact_photo_id_media_id_fk" FOREIGN KEY ("version_policies_contact_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "cocon_policies_contact_policies_contact_photo_idx" ON "cocon" USING btree ("policies_contact_photo_id");
  CREATE INDEX "_cocon_v_version_policies_contact_version_policies_conta_idx" ON "_cocon_v" USING btree ("version_policies_contact_photo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon" DROP CONSTRAINT "cocon_policies_contact_photo_id_media_id_fk";
  
  ALTER TABLE "_cocon_v" DROP CONSTRAINT "_cocon_v_version_policies_contact_photo_id_media_id_fk";
  
  DROP INDEX "cocon_policies_contact_policies_contact_photo_idx";
  DROP INDEX "_cocon_v_version_policies_contact_version_policies_conta_idx";
  ALTER TABLE "cocon" DROP COLUMN "policies_contact_name";
  ALTER TABLE "cocon" DROP COLUMN "policies_contact_phone";
  ALTER TABLE "cocon" DROP COLUMN "policies_contact_email";
  ALTER TABLE "cocon" DROP COLUMN "policies_contact_photo_id";
  ALTER TABLE "cocon_locales" DROP COLUMN "policies_contact_role";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_policies_contact_name";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_policies_contact_phone";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_policies_contact_email";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_policies_contact_photo_id";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_policies_contact_role";`)
}
