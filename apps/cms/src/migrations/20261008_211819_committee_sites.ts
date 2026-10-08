import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_committee_sites_home_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_committee_sites_home_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_sites_home_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_committee_sites_home_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_sites_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__committee_sites_v_version_home_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__committee_sites_v_version_home_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_sites_v_version_home_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__committee_sites_v_version_home_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_sites_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__committee_sites_v_published_locale" AS ENUM('es', 'en');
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
  
  CREATE TABLE "committee_sites" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"committee_id" integer,
  	"name" varchar,
  	"enabled" boolean DEFAULT false,
  	"home_hero_image_id" integer,
  	"home_hero_primary_cta_type" "enum_committee_sites_home_hero_primary_cta_type" DEFAULT 'internal',
  	"home_hero_primary_cta_page" "enum_committee_sites_home_hero_primary_cta_page",
  	"home_hero_primary_cta_url" varchar,
  	"home_cta_button_type" "enum_committee_sites_home_cta_button_type" DEFAULT 'internal',
  	"home_cta_button_page" "enum_committee_sites_home_cta_button_page",
  	"home_cta_button_url" varchar,
  	"home_cta_image_id" integer,
  	"about_hero_image_id" integer,
  	"about_who_we_are_image_id" integer,
  	"join_hero_image_id" integer,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_committee_sites_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "committee_sites_locales" (
  	"home_hero_eyebrow" varchar,
  	"home_hero_heading" varchar,
  	"home_hero_subheading" varchar,
  	"home_hero_primary_cta_label" varchar,
  	"home_about_heading" varchar,
  	"home_about_intro" varchar,
  	"home_about_link_label" varchar,
  	"home_cta_heading" varchar,
  	"home_cta_body" varchar,
  	"home_cta_button_label" varchar,
  	"about_hero_eyebrow" varchar,
  	"about_hero_heading" varchar,
  	"about_hero_subheading" varchar,
  	"about_who_we_are_heading" varchar,
  	"about_who_we_are_body" jsonb,
  	"about_team_heading" varchar,
  	"about_team_intro" varchar,
  	"join_hero_eyebrow" varchar,
  	"join_hero_heading" varchar,
  	"join_hero_subheading" varchar,
  	"join_volunteer_heading" varchar,
  	"join_volunteer_intro" varchar,
  	"join_form_heading" varchar,
  	"join_form_intro" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_committee_sites_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_committee_id" integer,
  	"version_name" varchar,
  	"version_enabled" boolean DEFAULT false,
  	"version_home_hero_image_id" integer,
  	"version_home_hero_primary_cta_type" "enum__committee_sites_v_version_home_hero_primary_cta_type" DEFAULT 'internal',
  	"version_home_hero_primary_cta_page" "enum__committee_sites_v_version_home_hero_primary_cta_page",
  	"version_home_hero_primary_cta_url" varchar,
  	"version_home_cta_button_type" "enum__committee_sites_v_version_home_cta_button_type" DEFAULT 'internal',
  	"version_home_cta_button_page" "enum__committee_sites_v_version_home_cta_button_page",
  	"version_home_cta_button_url" varchar,
  	"version_home_cta_image_id" integer,
  	"version_about_hero_image_id" integer,
  	"version_about_who_we_are_image_id" integer,
  	"version_join_hero_image_id" integer,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__committee_sites_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__committee_sites_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_committee_sites_v_locales" (
  	"version_home_hero_eyebrow" varchar,
  	"version_home_hero_heading" varchar,
  	"version_home_hero_subheading" varchar,
  	"version_home_hero_primary_cta_label" varchar,
  	"version_home_about_heading" varchar,
  	"version_home_about_intro" varchar,
  	"version_home_about_link_label" varchar,
  	"version_home_cta_heading" varchar,
  	"version_home_cta_body" varchar,
  	"version_home_cta_button_label" varchar,
  	"version_about_hero_eyebrow" varchar,
  	"version_about_hero_heading" varchar,
  	"version_about_hero_subheading" varchar,
  	"version_about_who_we_are_heading" varchar,
  	"version_about_who_we_are_body" jsonb,
  	"version_about_team_heading" varchar,
  	"version_about_team_intro" varchar,
  	"version_join_hero_eyebrow" varchar,
  	"version_join_hero_heading" varchar,
  	"version_join_hero_subheading" varchar,
  	"version_join_volunteer_heading" varchar,
  	"version_join_volunteer_intro" varchar,
  	"version_join_form_heading" varchar,
  	"version_join_form_intro" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "committee_sites_id" integer;
  ALTER TABLE "committee_sites_home_stats" ADD CONSTRAINT "committee_sites_home_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_home_stats_locales" ADD CONSTRAINT "committee_sites_home_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_home_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_join_volunteer_items" ADD CONSTRAINT "committee_sites_join_volunteer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_join_volunteer_items_locales" ADD CONSTRAINT "committee_sites_join_volunteer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_join_volunteer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_home_hero_image_id_media_id_fk" FOREIGN KEY ("home_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_home_cta_image_id_media_id_fk" FOREIGN KEY ("home_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_about_hero_image_id_media_id_fk" FOREIGN KEY ("about_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_about_who_we_are_image_id_media_id_fk" FOREIGN KEY ("about_who_we_are_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_join_hero_image_id_media_id_fk" FOREIGN KEY ("join_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites" ADD CONSTRAINT "committee_sites_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_locales" ADD CONSTRAINT "committee_sites_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_home_stats" ADD CONSTRAINT "_committee_sites_v_version_home_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_home_stats_locales" ADD CONSTRAINT "_committee_sites_v_version_home_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_version_home_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items" ADD CONSTRAINT "_committee_sites_v_version_join_volunteer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items_locales" ADD CONSTRAINT "_committee_sites_v_version_join_volunteer_items_locales_p_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_version_join_volunteer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_parent_id_committee_sites_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_committee_id_committees_id_fk" FOREIGN KEY ("version_committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_home_hero_image_id_media_id_fk" FOREIGN KEY ("version_home_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_home_cta_image_id_media_id_fk" FOREIGN KEY ("version_home_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_about_hero_image_id_media_id_fk" FOREIGN KEY ("version_about_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_about_who_we_are_image_id_media_id_fk" FOREIGN KEY ("version_about_who_we_are_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_join_hero_image_id_media_id_fk" FOREIGN KEY ("version_join_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v" ADD CONSTRAINT "_committee_sites_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_locales" ADD CONSTRAINT "_committee_sites_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "committee_sites_home_stats_order_idx" ON "committee_sites_home_stats" USING btree ("_order");
  CREATE INDEX "committee_sites_home_stats_parent_id_idx" ON "committee_sites_home_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_home_stats_locales_locale_parent_id_unique" ON "committee_sites_home_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_join_volunteer_items_order_idx" ON "committee_sites_join_volunteer_items" USING btree ("_order");
  CREATE INDEX "committee_sites_join_volunteer_items_parent_id_idx" ON "committee_sites_join_volunteer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_join_volunteer_items_locales_locale_parent_i" ON "committee_sites_join_volunteer_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "committee_sites_committee_idx" ON "committee_sites" USING btree ("committee_id");
  CREATE INDEX "committee_sites_home_hero_home_hero_image_idx" ON "committee_sites" USING btree ("home_hero_image_id");
  CREATE INDEX "committee_sites_home_cta_home_cta_image_idx" ON "committee_sites" USING btree ("home_cta_image_id");
  CREATE INDEX "committee_sites_about_hero_about_hero_image_idx" ON "committee_sites" USING btree ("about_hero_image_id");
  CREATE INDEX "committee_sites_about_who_we_are_about_who_we_are_image_idx" ON "committee_sites" USING btree ("about_who_we_are_image_id");
  CREATE INDEX "committee_sites_join_hero_join_hero_image_idx" ON "committee_sites" USING btree ("join_hero_image_id");
  CREATE INDEX "committee_sites_seo_seo_image_idx" ON "committee_sites" USING btree ("seo_image_id");
  CREATE INDEX "committee_sites_updated_at_idx" ON "committee_sites" USING btree ("updated_at");
  CREATE INDEX "committee_sites_created_at_idx" ON "committee_sites" USING btree ("created_at");
  CREATE INDEX "committee_sites_deleted_at_idx" ON "committee_sites" USING btree ("deleted_at");
  CREATE INDEX "committee_sites__status_idx" ON "committee_sites" USING btree ("_status");
  CREATE UNIQUE INDEX "committee_sites_locales_locale_parent_id_unique" ON "committee_sites_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_version_home_stats_order_idx" ON "_committee_sites_v_version_home_stats" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_version_home_stats_parent_id_idx" ON "_committee_sites_v_version_home_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_version_home_stats_locales_locale_parent_" ON "_committee_sites_v_version_home_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_version_join_volunteer_items_order_idx" ON "_committee_sites_v_version_join_volunteer_items" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_version_join_volunteer_items_parent_id_idx" ON "_committee_sites_v_version_join_volunteer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_version_join_volunteer_items_locales_loca" ON "_committee_sites_v_version_join_volunteer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_parent_idx" ON "_committee_sites_v" USING btree ("parent_id");
  CREATE INDEX "_committee_sites_v_version_version_committee_idx" ON "_committee_sites_v" USING btree ("version_committee_id");
  CREATE INDEX "_committee_sites_v_version_home_hero_version_home_hero_i_idx" ON "_committee_sites_v" USING btree ("version_home_hero_image_id");
  CREATE INDEX "_committee_sites_v_version_home_cta_version_home_cta_ima_idx" ON "_committee_sites_v" USING btree ("version_home_cta_image_id");
  CREATE INDEX "_committee_sites_v_version_about_hero_version_about_hero_idx" ON "_committee_sites_v" USING btree ("version_about_hero_image_id");
  CREATE INDEX "_committee_sites_v_version_about_who_we_are_version_abou_idx" ON "_committee_sites_v" USING btree ("version_about_who_we_are_image_id");
  CREATE INDEX "_committee_sites_v_version_join_hero_version_join_hero_i_idx" ON "_committee_sites_v" USING btree ("version_join_hero_image_id");
  CREATE INDEX "_committee_sites_v_version_seo_version_seo_image_idx" ON "_committee_sites_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_committee_sites_v_version_version_updated_at_idx" ON "_committee_sites_v" USING btree ("version_updated_at");
  CREATE INDEX "_committee_sites_v_version_version_created_at_idx" ON "_committee_sites_v" USING btree ("version_created_at");
  CREATE INDEX "_committee_sites_v_version_version_deleted_at_idx" ON "_committee_sites_v" USING btree ("version_deleted_at");
  CREATE INDEX "_committee_sites_v_version_version__status_idx" ON "_committee_sites_v" USING btree ("version__status");
  CREATE INDEX "_committee_sites_v_created_at_idx" ON "_committee_sites_v" USING btree ("created_at");
  CREATE INDEX "_committee_sites_v_updated_at_idx" ON "_committee_sites_v" USING btree ("updated_at");
  CREATE INDEX "_committee_sites_v_snapshot_idx" ON "_committee_sites_v" USING btree ("snapshot");
  CREATE INDEX "_committee_sites_v_published_locale_idx" ON "_committee_sites_v" USING btree ("published_locale");
  CREATE INDEX "_committee_sites_v_latest_idx" ON "_committee_sites_v" USING btree ("latest");
  CREATE INDEX "_committee_sites_v_autosave_idx" ON "_committee_sites_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_committee_sites_v_locales_locale_parent_id_unique" ON "_committee_sites_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_committee_sites_fk" FOREIGN KEY ("committee_sites_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_committee_sites_id_idx" ON "payload_locked_documents_rels" USING btree ("committee_sites_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "committee_sites_home_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_home_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_join_volunteer_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_join_volunteer_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_home_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_home_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_version_join_volunteer_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "committee_sites_home_stats" CASCADE;
  DROP TABLE "committee_sites_home_stats_locales" CASCADE;
  DROP TABLE "committee_sites_join_volunteer_items" CASCADE;
  DROP TABLE "committee_sites_join_volunteer_items_locales" CASCADE;
  DROP TABLE "committee_sites" CASCADE;
  DROP TABLE "committee_sites_locales" CASCADE;
  DROP TABLE "_committee_sites_v_version_home_stats" CASCADE;
  DROP TABLE "_committee_sites_v_version_home_stats_locales" CASCADE;
  DROP TABLE "_committee_sites_v_version_join_volunteer_items" CASCADE;
  DROP TABLE "_committee_sites_v_version_join_volunteer_items_locales" CASCADE;
  DROP TABLE "_committee_sites_v" CASCADE;
  DROP TABLE "_committee_sites_v_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_committee_sites_fk";
  
  DROP INDEX "payload_locked_documents_rels_committee_sites_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "committee_sites_id";
  DROP TYPE "public"."enum_committee_sites_home_hero_primary_cta_type";
  DROP TYPE "public"."enum_committee_sites_home_hero_primary_cta_page";
  DROP TYPE "public"."enum_committee_sites_home_cta_button_type";
  DROP TYPE "public"."enum_committee_sites_home_cta_button_page";
  DROP TYPE "public"."enum_committee_sites_status";
  DROP TYPE "public"."enum__committee_sites_v_version_home_hero_primary_cta_type";
  DROP TYPE "public"."enum__committee_sites_v_version_home_hero_primary_cta_page";
  DROP TYPE "public"."enum__committee_sites_v_version_home_cta_button_type";
  DROP TYPE "public"."enum__committee_sites_v_version_home_cta_button_page";
  DROP TYPE "public"."enum__committee_sites_v_version_status";
  DROP TYPE "public"."enum__committee_sites_v_published_locale";`)
}
