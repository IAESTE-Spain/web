import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "committees" ADD COLUMN "logo_on_dark_id" integer;
  ALTER TABLE "committees" ADD COLUMN "logo_on_light_id" integer;
  ALTER TABLE "committees" ADD COLUMN "logo_icon_id" integer;
  ALTER TABLE "committees" ADD CONSTRAINT "committees_logo_on_dark_id_media_id_fk" FOREIGN KEY ("logo_on_dark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committees" ADD CONSTRAINT "committees_logo_on_light_id_media_id_fk" FOREIGN KEY ("logo_on_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committees" ADD CONSTRAINT "committees_logo_icon_id_media_id_fk" FOREIGN KEY ("logo_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "committees_logo_logo_on_dark_idx" ON "committees" USING btree ("logo_on_dark_id");
  CREATE INDEX "committees_logo_logo_on_light_idx" ON "committees" USING btree ("logo_on_light_id");
  CREATE INDEX "committees_logo_logo_icon_idx" ON "committees" USING btree ("logo_icon_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "committees" DROP CONSTRAINT "committees_logo_on_dark_id_media_id_fk";
  
  ALTER TABLE "committees" DROP CONSTRAINT "committees_logo_on_light_id_media_id_fk";
  
  ALTER TABLE "committees" DROP CONSTRAINT "committees_logo_icon_id_media_id_fk";
  
  DROP INDEX "committees_logo_logo_on_dark_idx";
  DROP INDEX "committees_logo_logo_on_light_idx";
  DROP INDEX "committees_logo_logo_icon_idx";
  ALTER TABLE "committees" DROP COLUMN "logo_on_dark_id";
  ALTER TABLE "committees" DROP COLUMN "logo_on_light_id";
  ALTER TABLE "committees" DROP COLUMN "logo_icon_id";`)
}
