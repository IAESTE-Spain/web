import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ADD COLUMN "committee_id" integer;
  ALTER TABLE "posts" ADD COLUMN "also_on_national" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "version_committee_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_also_on_national" boolean DEFAULT false;
  ALTER TABLE "team" ADD COLUMN "committee_id" integer;
  ALTER TABLE "media" ADD COLUMN "committee_id" integer;
  ALTER TABLE "users" ADD COLUMN "committee_id" integer;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_committee_id_committees_id_fk" FOREIGN KEY ("version_committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team" ADD CONSTRAINT "team_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users" ADD CONSTRAINT "users_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_committee_idx" ON "posts" USING btree ("committee_id");
  CREATE INDEX "_posts_v_version_version_committee_idx" ON "_posts_v" USING btree ("version_committee_id");
  CREATE INDEX "team_committee_idx" ON "team" USING btree ("committee_id");
  CREATE INDEX "media_committee_idx" ON "media" USING btree ("committee_id");
  CREATE INDEX "users_committee_idx" ON "users" USING btree ("committee_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" DROP CONSTRAINT "posts_committee_id_committees_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_committee_id_committees_id_fk";
  
  ALTER TABLE "team" DROP CONSTRAINT "team_committee_id_committees_id_fk";
  
  ALTER TABLE "media" DROP CONSTRAINT "media_committee_id_committees_id_fk";
  
  ALTER TABLE "users" DROP CONSTRAINT "users_committee_id_committees_id_fk";
  
  DROP INDEX "posts_committee_idx";
  DROP INDEX "_posts_v_version_version_committee_idx";
  DROP INDEX "team_committee_idx";
  DROP INDEX "media_committee_idx";
  DROP INDEX "users_committee_idx";
  ALTER TABLE "posts" DROP COLUMN "committee_id";
  ALTER TABLE "posts" DROP COLUMN "also_on_national";
  ALTER TABLE "_posts_v" DROP COLUMN "version_committee_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_also_on_national";
  ALTER TABLE "team" DROP COLUMN "committee_id";
  ALTER TABLE "media" DROP COLUMN "committee_id";
  ALTER TABLE "users" DROP COLUMN "committee_id";`)
}
