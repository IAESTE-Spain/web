import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "cocon_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "cocon_team_members_locales" (
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_team_members_locales" (
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  DROP TABLE "cocon_team_items" CASCADE;
  DROP TABLE "cocon_team_items_locales" CASCADE;
  DROP TABLE "_cocon_v_version_team_items" CASCADE;
  DROP TABLE "_cocon_v_version_team_items_locales" CASCADE;
  ALTER TABLE "cocon_team_members" ADD CONSTRAINT "cocon_team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cocon_team_members" ADD CONSTRAINT "cocon_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_team_members_locales" ADD CONSTRAINT "cocon_team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_members" ADD CONSTRAINT "_cocon_v_version_team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_members" ADD CONSTRAINT "_cocon_v_version_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_members_locales" ADD CONSTRAINT "_cocon_v_version_team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_team_members"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "cocon_team_members_order_idx" ON "cocon_team_members" USING btree ("_order");
  CREATE INDEX "cocon_team_members_parent_id_idx" ON "cocon_team_members" USING btree ("_parent_id");
  CREATE INDEX "cocon_team_members_photo_idx" ON "cocon_team_members" USING btree ("photo_id");
  CREATE UNIQUE INDEX "cocon_team_members_locales_locale_parent_id_unique" ON "cocon_team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_team_members_order_idx" ON "_cocon_v_version_team_members" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_team_members_parent_id_idx" ON "_cocon_v_version_team_members" USING btree ("_parent_id");
  CREATE INDEX "_cocon_v_version_team_members_photo_idx" ON "_cocon_v_version_team_members" USING btree ("photo_id");
  CREATE UNIQUE INDEX "_cocon_v_version_team_members_locales_locale_parent_id_uniqu" ON "_cocon_v_version_team_members_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "cocon_team_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_team_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_team_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_team_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  DROP TABLE "cocon_team_members" CASCADE;
  DROP TABLE "cocon_team_members_locales" CASCADE;
  DROP TABLE "_cocon_v_version_team_members" CASCADE;
  DROP TABLE "_cocon_v_version_team_members_locales" CASCADE;
  ALTER TABLE "cocon_team_items" ADD CONSTRAINT "cocon_team_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_team_items_locales" ADD CONSTRAINT "cocon_team_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_team_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_items" ADD CONSTRAINT "_cocon_v_version_team_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_items_locales" ADD CONSTRAINT "_cocon_v_version_team_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_team_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "cocon_team_items_order_idx" ON "cocon_team_items" USING btree ("_order");
  CREATE INDEX "cocon_team_items_parent_id_idx" ON "cocon_team_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_team_items_locales_locale_parent_id_unique" ON "cocon_team_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_team_items_order_idx" ON "_cocon_v_version_team_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_team_items_parent_id_idx" ON "_cocon_v_version_team_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_team_items_locales_locale_parent_id_unique" ON "_cocon_v_version_team_items_locales" USING btree ("_locale","_parent_id");`)
}
