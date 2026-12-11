import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon" ADD COLUMN "workshops_page_image_id" integer;
  ALTER TABLE "cocon" ADD COLUMN "policies_page_image_id" integer;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_workshops_page_image_id" integer;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_policies_page_image_id" integer;
  ALTER TABLE "cocon" ADD CONSTRAINT "cocon_workshops_page_image_id_media_id_fk" FOREIGN KEY ("workshops_page_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cocon" ADD CONSTRAINT "cocon_policies_page_image_id_media_id_fk" FOREIGN KEY ("policies_page_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v" ADD CONSTRAINT "_cocon_v_version_workshops_page_image_id_media_id_fk" FOREIGN KEY ("version_workshops_page_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v" ADD CONSTRAINT "_cocon_v_version_policies_page_image_id_media_id_fk" FOREIGN KEY ("version_policies_page_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "cocon_workshops_workshops_page_image_idx" ON "cocon" USING btree ("workshops_page_image_id");
  CREATE INDEX "cocon_policies_policies_page_image_idx" ON "cocon" USING btree ("policies_page_image_id");
  CREATE INDEX "_cocon_v_version_workshops_version_workshops_page_image_idx" ON "_cocon_v" USING btree ("version_workshops_page_image_id");
  CREATE INDEX "_cocon_v_version_policies_version_policies_page_image_idx" ON "_cocon_v" USING btree ("version_policies_page_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cocon" DROP CONSTRAINT "cocon_workshops_page_image_id_media_id_fk";
  
  ALTER TABLE "cocon" DROP CONSTRAINT "cocon_policies_page_image_id_media_id_fk";
  
  ALTER TABLE "_cocon_v" DROP CONSTRAINT "_cocon_v_version_workshops_page_image_id_media_id_fk";
  
  ALTER TABLE "_cocon_v" DROP CONSTRAINT "_cocon_v_version_policies_page_image_id_media_id_fk";
  
  DROP INDEX "cocon_workshops_workshops_page_image_idx";
  DROP INDEX "cocon_policies_policies_page_image_idx";
  DROP INDEX "_cocon_v_version_workshops_version_workshops_page_image_idx";
  DROP INDEX "_cocon_v_version_policies_version_policies_page_image_idx";
  ALTER TABLE "cocon" DROP COLUMN "workshops_page_image_id";
  ALTER TABLE "cocon" DROP COLUMN "policies_page_image_id";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_workshops_page_image_id";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_policies_page_image_id";`)
}
