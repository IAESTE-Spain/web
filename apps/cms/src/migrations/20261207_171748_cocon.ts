import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_cocon_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cocon_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cocon_v_published_locale" AS ENUM('es', 'en', 'ca');
  CREATE TABLE "cocon_information_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_information_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_arrival_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_arrival_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_programme_days_slots" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar
  );
  
  CREATE TABLE "cocon_programme_days_slots_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_programme_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_programme_days_locales" (
  	"day" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_workshops_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_workshops_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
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
  
  CREATE TABLE "cocon_policies_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_policies_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_fees_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cocon_fees_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_cocon_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "cocon_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"notice" varchar,
  	"information_heading" varchar,
  	"information_intro" varchar,
  	"arrival_heading" varchar,
  	"arrival_intro" varchar,
  	"programme_heading" varchar,
  	"programme_intro" varchar,
  	"workshops_heading" varchar,
  	"workshops_intro" varchar,
  	"team_heading" varchar,
  	"team_intro" varchar,
  	"policies_heading" varchar,
  	"policies_intro" varchar,
  	"fees_heading" varchar,
  	"fees_intro" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_information_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_information_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_arrival_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_arrival_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_programme_days_slots" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_programme_days_slots_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_programme_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_programme_days_locales" (
  	"day" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_workshops_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_workshops_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_cocon_v_version_policies_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_policies_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_fees_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_fees_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__cocon_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__cocon_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_cocon_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_notice" varchar,
  	"version_information_heading" varchar,
  	"version_information_intro" varchar,
  	"version_arrival_heading" varchar,
  	"version_arrival_intro" varchar,
  	"version_programme_heading" varchar,
  	"version_programme_intro" varchar,
  	"version_workshops_heading" varchar,
  	"version_workshops_intro" varchar,
  	"version_team_heading" varchar,
  	"version_team_intro" varchar,
  	"version_policies_heading" varchar,
  	"version_policies_intro" varchar,
  	"version_fees_heading" varchar,
  	"version_fees_intro" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "cocon_information_items" ADD CONSTRAINT "cocon_information_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_information_items_locales" ADD CONSTRAINT "cocon_information_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_information_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_arrival_items" ADD CONSTRAINT "cocon_arrival_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_arrival_items_locales" ADD CONSTRAINT "cocon_arrival_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_arrival_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_programme_days_slots" ADD CONSTRAINT "cocon_programme_days_slots_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_programme_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_programme_days_slots_locales" ADD CONSTRAINT "cocon_programme_days_slots_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_programme_days_slots"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_programme_days" ADD CONSTRAINT "cocon_programme_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_programme_days_locales" ADD CONSTRAINT "cocon_programme_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_programme_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_workshops_items" ADD CONSTRAINT "cocon_workshops_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_workshops_items_locales" ADD CONSTRAINT "cocon_workshops_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_workshops_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_team_items" ADD CONSTRAINT "cocon_team_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_team_items_locales" ADD CONSTRAINT "cocon_team_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_team_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_policies_items" ADD CONSTRAINT "cocon_policies_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_policies_items_locales" ADD CONSTRAINT "cocon_policies_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_policies_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_fees_items" ADD CONSTRAINT "cocon_fees_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_fees_items_locales" ADD CONSTRAINT "cocon_fees_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_fees_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon" ADD CONSTRAINT "cocon_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cocon" ADD CONSTRAINT "cocon_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cocon_locales" ADD CONSTRAINT "cocon_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_information_items" ADD CONSTRAINT "_cocon_v_version_information_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_information_items_locales" ADD CONSTRAINT "_cocon_v_version_information_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_information_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_arrival_items" ADD CONSTRAINT "_cocon_v_version_arrival_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_arrival_items_locales" ADD CONSTRAINT "_cocon_v_version_arrival_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_arrival_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_programme_days_slots" ADD CONSTRAINT "_cocon_v_version_programme_days_slots_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_programme_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_programme_days_slots_locales" ADD CONSTRAINT "_cocon_v_version_programme_days_slots_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_programme_days_slots"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_programme_days" ADD CONSTRAINT "_cocon_v_version_programme_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_programme_days_locales" ADD CONSTRAINT "_cocon_v_version_programme_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_programme_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_items" ADD CONSTRAINT "_cocon_v_version_workshops_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_items_locales" ADD CONSTRAINT "_cocon_v_version_workshops_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_workshops_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_items" ADD CONSTRAINT "_cocon_v_version_team_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_team_items_locales" ADD CONSTRAINT "_cocon_v_version_team_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_team_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_policies_items" ADD CONSTRAINT "_cocon_v_version_policies_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_policies_items_locales" ADD CONSTRAINT "_cocon_v_version_policies_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_policies_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_fees_items" ADD CONSTRAINT "_cocon_v_version_fees_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_fees_items_locales" ADD CONSTRAINT "_cocon_v_version_fees_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_fees_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v" ADD CONSTRAINT "_cocon_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v" ADD CONSTRAINT "_cocon_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v_locales" ADD CONSTRAINT "_cocon_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "cocon_information_items_order_idx" ON "cocon_information_items" USING btree ("_order");
  CREATE INDEX "cocon_information_items_parent_id_idx" ON "cocon_information_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_information_items_locales_locale_parent_id_unique" ON "cocon_information_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_arrival_items_order_idx" ON "cocon_arrival_items" USING btree ("_order");
  CREATE INDEX "cocon_arrival_items_parent_id_idx" ON "cocon_arrival_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_arrival_items_locales_locale_parent_id_unique" ON "cocon_arrival_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_programme_days_slots_order_idx" ON "cocon_programme_days_slots" USING btree ("_order");
  CREATE INDEX "cocon_programme_days_slots_parent_id_idx" ON "cocon_programme_days_slots" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_programme_days_slots_locales_locale_parent_id_unique" ON "cocon_programme_days_slots_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_programme_days_order_idx" ON "cocon_programme_days" USING btree ("_order");
  CREATE INDEX "cocon_programme_days_parent_id_idx" ON "cocon_programme_days" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_programme_days_locales_locale_parent_id_unique" ON "cocon_programme_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_workshops_items_order_idx" ON "cocon_workshops_items" USING btree ("_order");
  CREATE INDEX "cocon_workshops_items_parent_id_idx" ON "cocon_workshops_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_workshops_items_locales_locale_parent_id_unique" ON "cocon_workshops_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_team_items_order_idx" ON "cocon_team_items" USING btree ("_order");
  CREATE INDEX "cocon_team_items_parent_id_idx" ON "cocon_team_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_team_items_locales_locale_parent_id_unique" ON "cocon_team_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_policies_items_order_idx" ON "cocon_policies_items" USING btree ("_order");
  CREATE INDEX "cocon_policies_items_parent_id_idx" ON "cocon_policies_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_policies_items_locales_locale_parent_id_unique" ON "cocon_policies_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_fees_items_order_idx" ON "cocon_fees_items" USING btree ("_order");
  CREATE INDEX "cocon_fees_items_parent_id_idx" ON "cocon_fees_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_fees_items_locales_locale_parent_id_unique" ON "cocon_fees_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_hero_hero_image_idx" ON "cocon" USING btree ("hero_image_id");
  CREATE INDEX "cocon_seo_seo_image_idx" ON "cocon" USING btree ("seo_image_id");
  CREATE INDEX "cocon__status_idx" ON "cocon" USING btree ("_status");
  CREATE UNIQUE INDEX "cocon_locales_locale_parent_id_unique" ON "cocon_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_information_items_order_idx" ON "_cocon_v_version_information_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_information_items_parent_id_idx" ON "_cocon_v_version_information_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_information_items_locales_locale_parent_id_" ON "_cocon_v_version_information_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_arrival_items_order_idx" ON "_cocon_v_version_arrival_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_arrival_items_parent_id_idx" ON "_cocon_v_version_arrival_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_arrival_items_locales_locale_parent_id_uniq" ON "_cocon_v_version_arrival_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_programme_days_slots_order_idx" ON "_cocon_v_version_programme_days_slots" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_programme_days_slots_parent_id_idx" ON "_cocon_v_version_programme_days_slots" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_programme_days_slots_locales_locale_parent_" ON "_cocon_v_version_programme_days_slots_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_programme_days_order_idx" ON "_cocon_v_version_programme_days" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_programme_days_parent_id_idx" ON "_cocon_v_version_programme_days" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_programme_days_locales_locale_parent_id_uni" ON "_cocon_v_version_programme_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_workshops_items_order_idx" ON "_cocon_v_version_workshops_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_workshops_items_parent_id_idx" ON "_cocon_v_version_workshops_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_workshops_items_locales_locale_parent_id_un" ON "_cocon_v_version_workshops_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_team_items_order_idx" ON "_cocon_v_version_team_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_team_items_parent_id_idx" ON "_cocon_v_version_team_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_team_items_locales_locale_parent_id_unique" ON "_cocon_v_version_team_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_policies_items_order_idx" ON "_cocon_v_version_policies_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_policies_items_parent_id_idx" ON "_cocon_v_version_policies_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_policies_items_locales_locale_parent_id_uni" ON "_cocon_v_version_policies_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_fees_items_order_idx" ON "_cocon_v_version_fees_items" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_fees_items_parent_id_idx" ON "_cocon_v_version_fees_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_fees_items_locales_locale_parent_id_unique" ON "_cocon_v_version_fees_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_hero_version_hero_image_idx" ON "_cocon_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_cocon_v_version_seo_version_seo_image_idx" ON "_cocon_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_cocon_v_version_version__status_idx" ON "_cocon_v" USING btree ("version__status");
  CREATE INDEX "_cocon_v_created_at_idx" ON "_cocon_v" USING btree ("created_at");
  CREATE INDEX "_cocon_v_updated_at_idx" ON "_cocon_v" USING btree ("updated_at");
  CREATE INDEX "_cocon_v_snapshot_idx" ON "_cocon_v" USING btree ("snapshot");
  CREATE INDEX "_cocon_v_published_locale_idx" ON "_cocon_v" USING btree ("published_locale");
  CREATE INDEX "_cocon_v_latest_idx" ON "_cocon_v" USING btree ("latest");
  CREATE INDEX "_cocon_v_autosave_idx" ON "_cocon_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_cocon_v_locales_locale_parent_id_unique" ON "_cocon_v_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "cocon_information_items" CASCADE;
  DROP TABLE "cocon_information_items_locales" CASCADE;
  DROP TABLE "cocon_arrival_items" CASCADE;
  DROP TABLE "cocon_arrival_items_locales" CASCADE;
  DROP TABLE "cocon_programme_days_slots" CASCADE;
  DROP TABLE "cocon_programme_days_slots_locales" CASCADE;
  DROP TABLE "cocon_programme_days" CASCADE;
  DROP TABLE "cocon_programme_days_locales" CASCADE;
  DROP TABLE "cocon_workshops_items" CASCADE;
  DROP TABLE "cocon_workshops_items_locales" CASCADE;
  DROP TABLE "cocon_team_items" CASCADE;
  DROP TABLE "cocon_team_items_locales" CASCADE;
  DROP TABLE "cocon_policies_items" CASCADE;
  DROP TABLE "cocon_policies_items_locales" CASCADE;
  DROP TABLE "cocon_fees_items" CASCADE;
  DROP TABLE "cocon_fees_items_locales" CASCADE;
  DROP TABLE "cocon" CASCADE;
  DROP TABLE "cocon_locales" CASCADE;
  DROP TABLE "_cocon_v_version_information_items" CASCADE;
  DROP TABLE "_cocon_v_version_information_items_locales" CASCADE;
  DROP TABLE "_cocon_v_version_arrival_items" CASCADE;
  DROP TABLE "_cocon_v_version_arrival_items_locales" CASCADE;
  DROP TABLE "_cocon_v_version_programme_days_slots" CASCADE;
  DROP TABLE "_cocon_v_version_programme_days_slots_locales" CASCADE;
  DROP TABLE "_cocon_v_version_programme_days" CASCADE;
  DROP TABLE "_cocon_v_version_programme_days_locales" CASCADE;
  DROP TABLE "_cocon_v_version_workshops_items" CASCADE;
  DROP TABLE "_cocon_v_version_workshops_items_locales" CASCADE;
  DROP TABLE "_cocon_v_version_team_items" CASCADE;
  DROP TABLE "_cocon_v_version_team_items_locales" CASCADE;
  DROP TABLE "_cocon_v_version_policies_items" CASCADE;
  DROP TABLE "_cocon_v_version_policies_items_locales" CASCADE;
  DROP TABLE "_cocon_v_version_fees_items" CASCADE;
  DROP TABLE "_cocon_v_version_fees_items_locales" CASCADE;
  DROP TABLE "_cocon_v" CASCADE;
  DROP TABLE "_cocon_v_locales" CASCADE;
  DROP TYPE "public"."enum_cocon_status";
  DROP TYPE "public"."enum__cocon_v_version_status";
  DROP TYPE "public"."enum__cocon_v_published_locale";`)
}
