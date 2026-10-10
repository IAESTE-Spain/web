import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "committee_sites_home_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_home_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_join_volunteer_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_join_volunteer_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_home_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_home_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "committee_sites_home_stats" CASCADE;
  DROP TABLE "committee_sites_home_stats_locales" CASCADE;
  DROP TABLE "committee_sites_join_volunteer_items" CASCADE;
  DROP TABLE "committee_sites_join_volunteer_items_locales" CASCADE;
  DROP TABLE "_committee_sites_v_version_home_stats" CASCADE;
  DROP TABLE "_committee_sites_v_version_home_stats_locales" CASCADE;
  DROP TABLE "_committee_sites_v_version_join_volunteer_items" CASCADE;
  DROP TABLE "_committee_sites_v_version_join_volunteer_items_locales" CASCADE;
  ALTER TABLE "committee_sites" DROP CONSTRAINT "committee_sites_home_cta_image_id_media_id_fk";
  
  ALTER TABLE "committee_sites" DROP CONSTRAINT "committee_sites_about_who_we_are_image_id_media_id_fk";
  
  ALTER TABLE "_committee_sites_v" DROP CONSTRAINT "_committee_sites_v_version_home_cta_image_id_media_id_fk";
  
  ALTER TABLE "_committee_sites_v" DROP CONSTRAINT "_committee_sites_v_version_about_who_we_are_image_id_media_id_fk";
  
  DROP INDEX "committee_sites_home_cta_home_cta_image_idx";
  DROP INDEX "committee_sites_about_who_we_are_about_who_we_are_image_idx";
  DROP INDEX "_committee_sites_v_version_home_cta_version_home_cta_ima_idx";
  DROP INDEX "_committee_sites_v_version_about_who_we_are_version_abou_idx";
  ALTER TABLE "committee_sites" DROP COLUMN "home_cta_button_type";
  ALTER TABLE "committee_sites" DROP COLUMN "home_cta_button_page";
  ALTER TABLE "committee_sites" DROP COLUMN "home_cta_button_url";
  ALTER TABLE "committee_sites" DROP COLUMN "home_cta_image_id";
  ALTER TABLE "committee_sites" DROP COLUMN "about_who_we_are_image_id";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "home_about_heading";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "home_about_intro";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "home_about_link_label";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "home_cta_heading";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "home_cta_body";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "home_cta_button_label";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "about_who_we_are_heading";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "about_who_we_are_body";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "about_team_heading";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "about_team_intro";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "join_volunteer_heading";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "join_volunteer_intro";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "join_form_heading";
  ALTER TABLE "committee_sites_locales" DROP COLUMN "join_form_intro";
  ALTER TABLE "_committee_sites_v" DROP COLUMN "version_home_cta_button_type";
  ALTER TABLE "_committee_sites_v" DROP COLUMN "version_home_cta_button_page";
  ALTER TABLE "_committee_sites_v" DROP COLUMN "version_home_cta_button_url";
  ALTER TABLE "_committee_sites_v" DROP COLUMN "version_home_cta_image_id";
  ALTER TABLE "_committee_sites_v" DROP COLUMN "version_about_who_we_are_image_id";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_home_about_heading";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_home_about_intro";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_home_about_link_label";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_home_cta_heading";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_home_cta_body";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_home_cta_button_label";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_about_who_we_are_heading";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_about_who_we_are_body";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_about_team_heading";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_about_team_intro";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_join_volunteer_heading";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_join_volunteer_intro";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_join_form_heading";
  ALTER TABLE "_committee_sites_v_locales" DROP COLUMN "version_join_form_intro";
  DROP TYPE "public"."enum_committee_sites_home_cta_button_type";
  DROP TYPE "public"."enum_committee_sites_home_cta_button_page";
  DROP TYPE "public"."enum__committee_sites_v_version_home_cta_button_type";
  DROP TYPE "public"."enum__committee_sites_v_version_home_cta_button_page";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_committee_sites_home_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_committee_sites_home_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_sites_v_version_home_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__committee_sites_v_version_home_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TABLE "committee_sites_home_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "committee_sites_home_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_join_volunteer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "committee_sites_join_volunteer_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_version_home_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_version_home_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_version_join_volunteer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_version_join_volunteer_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "committee_sites" ADD COLUMN "home_cta_button_type" "enum_committee_sites_home_cta_button_type" DEFAULT 'internal';
  ALTER TABLE "committee_sites" ADD COLUMN "home_cta_button_page" "enum_committee_sites_home_cta_button_page";
  ALTER TABLE "committee_sites" ADD COLUMN "home_cta_button_url" varchar;
  ALTER TABLE "committee_sites" ADD COLUMN "home_cta_image_id" integer;
  ALTER TABLE "committee_sites" ADD COLUMN "about_who_we_are_image_id" integer;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "home_about_heading" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "home_about_intro" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "home_about_link_label" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "home_cta_heading" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "home_cta_body" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "home_cta_button_label" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "about_who_we_are_heading" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "about_who_we_are_body" jsonb;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "about_team_heading" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "about_team_intro" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "join_volunteer_heading" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "join_volunteer_intro" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "join_form_heading" varchar;
  ALTER TABLE "committee_sites_locales" ADD COLUMN "join_form_intro" varchar;
  ALTER TABLE "_committee_sites_v" ADD COLUMN "version_home_cta_button_type" "enum__committee_sites_v_version_home_cta_button_type" DEFAULT 'internal';
  ALTER TABLE "_committee_sites_v" ADD COLUMN "version_home_cta_button_page" "enum__committee_sites_v_version_home_cta_button_page";
  ALTER TABLE "_committee_sites_v" ADD COLUMN "version_home_cta_button_url" varchar;
  ALTER TABLE "_committee_sites_v" ADD COLUMN "version_home_cta_image_id" integer;
  ALTER TABLE "_committee_sites_v" ADD COLUMN "version_about_who_we_are_image_id" integer;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_home_about_heading" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_home_about_intro" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_home_about_link_label" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_home_cta_heading" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_home_cta_body" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_home_cta_button_label" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_about_who_we_are_heading" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_about_who_we_are_body" jsonb;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_about_team_heading" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_about_team_intro" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_join_volunteer_heading" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_join_volunteer_intro" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_join_form_heading" varchar;
  ALTER TABLE "_committee_sites_v_locales" ADD COLUMN "version_join_form_intro" varchar;
  ALTER TABLE "committee_sites_home_stats" ADD CONSTRAINT "committee_sites_home_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_home_stats_locales" ADD CONSTRAINT "committee_sites_home_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_home_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_join_volunteer_items" ADD CONSTRAINT "committee_sites_join_volunteer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_join_volunteer_items_locales" ADD CONSTRAINT "committee_sites_join_volunteer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_join_volunteer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_home_stats" ADD CONSTRAINT "_committee_sites_v_version_home_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_home_stats_locales" ADD CONSTRAINT "_committee_sites_v_version_home_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_version_home_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items" ADD CONSTRAINT "_committee_sites_v_version_join_volunteer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items_locales" ADD CONSTRAINT "_committee_sites_v_version_join_volunteer_items_locales_p_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_version_join_volunteer_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "committee_sites_home_stats_order_idx" ON "committee_sites_home_stats" USING btree ("_order");
  CREATE INDEX "committee_sites_home_stats_parent_id_idx" ON "committee_sites_home_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_home_stats_locales_locale_parent_id_unique" ON "committee_sites_home_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_join_volunteer_items_order_idx" ON "committee_sites_join_volunteer_items" USING btree ("_order");
  CREATE INDEX "committee_sites_join_volunteer_items_parent_id_idx" ON "committee_sites_join_volunteer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_join_volunteer_items_locales_locale_parent_i" ON "committee_sites_join_volunteer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_version_home_stats_order_idx" ON "_committee_sites_v_version_home_stats" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_version_home_stats_parent_id_idx" ON "_committee_sites_v_version_home_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_version_home_stats_locales_locale_parent_" ON "_committee_sites_v_version_home_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_version_join_volunteer_items_order_idx" ON "_committee_sites_v_version_join_volunteer_items" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_version_join_volunteer_items_parent_id_idx" ON "_committee_sites_v_version_join_volunteer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_version_join_volunteer_items_locales_loca" ON "_committee_sites_v_version_join_volunteer_items_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_home_cta_image_id_media_id_fk" FOREIGN KEY ("home_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_about_who_we_are_image_id_media_id_fk" FOREIGN KEY ("about_who_we_are_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_home_cta_image_id_media_id_fk" FOREIGN KEY ("version_home_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_about_who_we_are_image_id_media_id_fk" FOREIGN KEY ("version_about_who_we_are_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "committee_sites_home_cta_home_cta_image_idx" ON "committee_sites" USING btree ("home_cta_image_id");
  CREATE INDEX "committee_sites_about_who_we_are_about_who_we_are_image_idx" ON "committee_sites" USING btree ("about_who_we_are_image_id");
  CREATE INDEX "_committee_sites_v_version_home_cta_version_home_cta_ima_idx" ON "_committee_sites_v" USING btree ("version_home_cta_image_id");
  CREATE INDEX "_committee_sites_v_version_about_who_we_are_version_abou_idx" ON "_committee_sites_v" USING btree ("version_about_who_we_are_image_id");`)
}
