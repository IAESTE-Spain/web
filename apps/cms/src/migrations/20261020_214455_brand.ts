import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_brand_files_section" AS ENUM('photos', 'social', 'documents');
  CREATE TYPE "public"."enum_brand_colour_swatches_token" AS ENUM('navy', 'blue', 'blueStrong', 'blueSecondary', 'sky', 'paper', 'line', 'grey', 'ink');
  CREATE TYPE "public"."enum_brand_components_items_key" AS ENUM('surfaces', 'headings', 'buttons', 'links', 'badges', 'cards', 'fields', 'icons', 'corners');
  CREATE TYPE "public"."enum_brand_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__brand_v_version_colour_swatches_token" AS ENUM('navy', 'blue', 'blueStrong', 'blueSecondary', 'sky', 'paper', 'line', 'grey', 'ink');
  CREATE TYPE "public"."enum__brand_v_version_components_items_key" AS ENUM('surfaces', 'headings', 'buttons', 'links', 'badges', 'cards', 'fields', 'icons', 'corners');
  CREATE TYPE "public"."enum__brand_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__brand_v_published_locale" AS ENUM('es', 'en', 'ca');
  CREATE TABLE "brand_files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"section" "enum_brand_files_section" DEFAULT 'photos' NOT NULL,
  	"english" boolean,
  	"preview_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_preview_url" varchar,
  	"sizes_preview_width" numeric,
  	"sizes_preview_height" numeric,
  	"sizes_preview_mime_type" varchar,
  	"sizes_preview_filesize" numeric,
  	"sizes_preview_filename" varchar
  );
  
  CREATE TABLE "brand_files_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "brand_logo_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "brand_logo_rules_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand_logo_donts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "brand_logo_donts_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand_colour_swatches" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"token" "enum_brand_colour_swatches_token"
  );
  
  CREATE TABLE "brand_colour_swatches_locales" (
  	"name" varchar,
  	"use" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand_components_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_brand_components_items_key"
  );
  
  CREATE TABLE "brand_components_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand_voice_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "brand_voice_rules_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand_web_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "brand_web_rules_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand_photos_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "brand_photos_rules_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "brand" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_brand_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "brand_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_lead" varchar,
  	"tools_posts_title" varchar,
  	"tools_posts_body" varchar,
  	"tools_posts_cta" varchar,
  	"tools_generator_title" varchar,
  	"tools_generator_body" varchar,
  	"tools_generator_cta" varchar,
  	"tools_certificate_title" varchar,
  	"tools_certificate_body" varchar,
  	"tools_certificate_cta" varchar,
  	"logo_heading" varchar,
  	"logo_lead" varchar,
  	"logo_cta" varchar,
  	"logo_horizontal_title" varchar,
  	"logo_horizontal_body" varchar,
  	"logo_vertical_title" varchar,
  	"logo_vertical_body" varchar,
  	"logo_donts_heading" varchar,
  	"colour_heading" varchar,
  	"colour_lead" varchar,
  	"colour_gradients_heading" varchar,
  	"colour_gradients_body" varchar,
  	"type_heading" varchar,
  	"type_lead" varchar,
  	"type_geist_title" varchar,
  	"type_geist_body" varchar,
  	"type_futura_title" varchar,
  	"type_futura_body" varchar,
  	"type_sentence_case_title" varchar,
  	"type_sentence_case_body" varchar,
  	"type_sample" varchar,
  	"components_heading" varchar,
  	"components_lead" varchar,
  	"voice_heading" varchar,
  	"voice_lead" varchar,
  	"voice_before" varchar,
  	"voice_after" varchar,
  	"web_heading" varchar,
  	"web_lead" varchar,
  	"photos_heading" varchar,
  	"photos_lead" varchar,
  	"photos_files_heading" varchar,
  	"photos_files_body" varchar,
  	"social_heading" varchar,
  	"social_lead" varchar,
  	"social_feed_title" varchar,
  	"social_feed_body" varchar,
  	"social_story_title" varchar,
  	"social_story_body" varchar,
  	"social_tagging_title" varchar,
  	"social_tagging_body" varchar,
  	"social_alt_title" varchar,
  	"social_alt_body" varchar,
  	"social_covers_heading" varchar,
  	"social_covers_body" varchar,
  	"documents_heading" varchar,
  	"documents_lead" varchar,
  	"logos_page_heading" varchar,
  	"logos_page_lead" varchar,
  	"logos_page_note" varchar,
  	"generator_page_heading" varchar,
  	"generator_page_lead" varchar,
  	"posts_page_heading" varchar,
  	"posts_page_lead" varchar,
  	"posts_page_caption_tip" varchar,
  	"certificate_page_heading" varchar,
  	"certificate_page_lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_logo_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_logo_rules_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_logo_donts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_logo_donts_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_colour_swatches" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"token" "enum__brand_v_version_colour_swatches_token",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_colour_swatches_locales" (
  	"name" varchar,
  	"use" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_components_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum__brand_v_version_components_items_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_components_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_voice_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_voice_rules_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_web_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_web_rules_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v_version_photos_rules" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_brand_v_version_photos_rules_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_brand_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__brand_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__brand_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_brand_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_lead" varchar,
  	"version_tools_posts_title" varchar,
  	"version_tools_posts_body" varchar,
  	"version_tools_posts_cta" varchar,
  	"version_tools_generator_title" varchar,
  	"version_tools_generator_body" varchar,
  	"version_tools_generator_cta" varchar,
  	"version_tools_certificate_title" varchar,
  	"version_tools_certificate_body" varchar,
  	"version_tools_certificate_cta" varchar,
  	"version_logo_heading" varchar,
  	"version_logo_lead" varchar,
  	"version_logo_cta" varchar,
  	"version_logo_horizontal_title" varchar,
  	"version_logo_horizontal_body" varchar,
  	"version_logo_vertical_title" varchar,
  	"version_logo_vertical_body" varchar,
  	"version_logo_donts_heading" varchar,
  	"version_colour_heading" varchar,
  	"version_colour_lead" varchar,
  	"version_colour_gradients_heading" varchar,
  	"version_colour_gradients_body" varchar,
  	"version_type_heading" varchar,
  	"version_type_lead" varchar,
  	"version_type_geist_title" varchar,
  	"version_type_geist_body" varchar,
  	"version_type_futura_title" varchar,
  	"version_type_futura_body" varchar,
  	"version_type_sentence_case_title" varchar,
  	"version_type_sentence_case_body" varchar,
  	"version_type_sample" varchar,
  	"version_components_heading" varchar,
  	"version_components_lead" varchar,
  	"version_voice_heading" varchar,
  	"version_voice_lead" varchar,
  	"version_voice_before" varchar,
  	"version_voice_after" varchar,
  	"version_web_heading" varchar,
  	"version_web_lead" varchar,
  	"version_photos_heading" varchar,
  	"version_photos_lead" varchar,
  	"version_photos_files_heading" varchar,
  	"version_photos_files_body" varchar,
  	"version_social_heading" varchar,
  	"version_social_lead" varchar,
  	"version_social_feed_title" varchar,
  	"version_social_feed_body" varchar,
  	"version_social_story_title" varchar,
  	"version_social_story_body" varchar,
  	"version_social_tagging_title" varchar,
  	"version_social_tagging_body" varchar,
  	"version_social_alt_title" varchar,
  	"version_social_alt_body" varchar,
  	"version_social_covers_heading" varchar,
  	"version_social_covers_body" varchar,
  	"version_documents_heading" varchar,
  	"version_documents_lead" varchar,
  	"version_logos_page_heading" varchar,
  	"version_logos_page_lead" varchar,
  	"version_logos_page_note" varchar,
  	"version_generator_page_heading" varchar,
  	"version_generator_page_lead" varchar,
  	"version_posts_page_heading" varchar,
  	"version_posts_page_lead" varchar,
  	"version_posts_page_caption_tip" varchar,
  	"version_certificate_page_heading" varchar,
  	"version_certificate_page_lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "brand_files_id" integer;
  ALTER TABLE "brand_files" ADD CONSTRAINT "brand_files_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brand_files_locales" ADD CONSTRAINT "brand_files_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_logo_rules" ADD CONSTRAINT "brand_logo_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_logo_rules_locales" ADD CONSTRAINT "brand_logo_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_logo_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_logo_donts" ADD CONSTRAINT "brand_logo_donts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_logo_donts_locales" ADD CONSTRAINT "brand_logo_donts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_logo_donts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_colour_swatches" ADD CONSTRAINT "brand_colour_swatches_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_colour_swatches_locales" ADD CONSTRAINT "brand_colour_swatches_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_colour_swatches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_components_items" ADD CONSTRAINT "brand_components_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_components_items_locales" ADD CONSTRAINT "brand_components_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_components_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_voice_rules" ADD CONSTRAINT "brand_voice_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_voice_rules_locales" ADD CONSTRAINT "brand_voice_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_voice_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_web_rules" ADD CONSTRAINT "brand_web_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_web_rules_locales" ADD CONSTRAINT "brand_web_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_web_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_photos_rules" ADD CONSTRAINT "brand_photos_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_photos_rules_locales" ADD CONSTRAINT "brand_photos_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand_photos_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brand_locales" ADD CONSTRAINT "brand_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_logo_rules" ADD CONSTRAINT "_brand_v_version_logo_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_logo_rules_locales" ADD CONSTRAINT "_brand_v_version_logo_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_logo_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_logo_donts" ADD CONSTRAINT "_brand_v_version_logo_donts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_logo_donts_locales" ADD CONSTRAINT "_brand_v_version_logo_donts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_logo_donts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_colour_swatches" ADD CONSTRAINT "_brand_v_version_colour_swatches_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_colour_swatches_locales" ADD CONSTRAINT "_brand_v_version_colour_swatches_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_colour_swatches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_components_items" ADD CONSTRAINT "_brand_v_version_components_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_components_items_locales" ADD CONSTRAINT "_brand_v_version_components_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_components_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_voice_rules" ADD CONSTRAINT "_brand_v_version_voice_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_voice_rules_locales" ADD CONSTRAINT "_brand_v_version_voice_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_voice_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_web_rules" ADD CONSTRAINT "_brand_v_version_web_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_web_rules_locales" ADD CONSTRAINT "_brand_v_version_web_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_web_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_photos_rules" ADD CONSTRAINT "_brand_v_version_photos_rules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_version_photos_rules_locales" ADD CONSTRAINT "_brand_v_version_photos_rules_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v_version_photos_rules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_brand_v_locales" ADD CONSTRAINT "_brand_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_brand_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "brand_files__order_idx" ON "brand_files" USING btree ("_order");
  CREATE INDEX "brand_files_preview_idx" ON "brand_files" USING btree ("preview_id");
  CREATE INDEX "brand_files_updated_at_idx" ON "brand_files" USING btree ("updated_at");
  CREATE INDEX "brand_files_created_at_idx" ON "brand_files" USING btree ("created_at");
  CREATE INDEX "brand_files_deleted_at_idx" ON "brand_files" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "brand_files_filename_idx" ON "brand_files" USING btree ("filename");
  CREATE INDEX "brand_files_sizes_preview_sizes_preview_filename_idx" ON "brand_files" USING btree ("sizes_preview_filename");
  CREATE UNIQUE INDEX "brand_files_locales_locale_parent_id_unique" ON "brand_files_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_logo_rules_order_idx" ON "brand_logo_rules" USING btree ("_order");
  CREATE INDEX "brand_logo_rules_parent_id_idx" ON "brand_logo_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_logo_rules_locales_locale_parent_id_unique" ON "brand_logo_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_logo_donts_order_idx" ON "brand_logo_donts" USING btree ("_order");
  CREATE INDEX "brand_logo_donts_parent_id_idx" ON "brand_logo_donts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_logo_donts_locales_locale_parent_id_unique" ON "brand_logo_donts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_colour_swatches_order_idx" ON "brand_colour_swatches" USING btree ("_order");
  CREATE INDEX "brand_colour_swatches_parent_id_idx" ON "brand_colour_swatches" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_colour_swatches_locales_locale_parent_id_unique" ON "brand_colour_swatches_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_components_items_order_idx" ON "brand_components_items" USING btree ("_order");
  CREATE INDEX "brand_components_items_parent_id_idx" ON "brand_components_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_components_items_locales_locale_parent_id_unique" ON "brand_components_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_voice_rules_order_idx" ON "brand_voice_rules" USING btree ("_order");
  CREATE INDEX "brand_voice_rules_parent_id_idx" ON "brand_voice_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_voice_rules_locales_locale_parent_id_unique" ON "brand_voice_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_web_rules_order_idx" ON "brand_web_rules" USING btree ("_order");
  CREATE INDEX "brand_web_rules_parent_id_idx" ON "brand_web_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_web_rules_locales_locale_parent_id_unique" ON "brand_web_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand_photos_rules_order_idx" ON "brand_photos_rules" USING btree ("_order");
  CREATE INDEX "brand_photos_rules_parent_id_idx" ON "brand_photos_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brand_photos_rules_locales_locale_parent_id_unique" ON "brand_photos_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "brand__status_idx" ON "brand" USING btree ("_status");
  CREATE UNIQUE INDEX "brand_locales_locale_parent_id_unique" ON "brand_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_logo_rules_order_idx" ON "_brand_v_version_logo_rules" USING btree ("_order");
  CREATE INDEX "_brand_v_version_logo_rules_parent_id_idx" ON "_brand_v_version_logo_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_logo_rules_locales_locale_parent_id_unique" ON "_brand_v_version_logo_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_logo_donts_order_idx" ON "_brand_v_version_logo_donts" USING btree ("_order");
  CREATE INDEX "_brand_v_version_logo_donts_parent_id_idx" ON "_brand_v_version_logo_donts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_logo_donts_locales_locale_parent_id_unique" ON "_brand_v_version_logo_donts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_colour_swatches_order_idx" ON "_brand_v_version_colour_swatches" USING btree ("_order");
  CREATE INDEX "_brand_v_version_colour_swatches_parent_id_idx" ON "_brand_v_version_colour_swatches" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_colour_swatches_locales_locale_parent_id_un" ON "_brand_v_version_colour_swatches_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_components_items_order_idx" ON "_brand_v_version_components_items" USING btree ("_order");
  CREATE INDEX "_brand_v_version_components_items_parent_id_idx" ON "_brand_v_version_components_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_components_items_locales_locale_parent_id_u" ON "_brand_v_version_components_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_voice_rules_order_idx" ON "_brand_v_version_voice_rules" USING btree ("_order");
  CREATE INDEX "_brand_v_version_voice_rules_parent_id_idx" ON "_brand_v_version_voice_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_voice_rules_locales_locale_parent_id_unique" ON "_brand_v_version_voice_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_web_rules_order_idx" ON "_brand_v_version_web_rules" USING btree ("_order");
  CREATE INDEX "_brand_v_version_web_rules_parent_id_idx" ON "_brand_v_version_web_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_web_rules_locales_locale_parent_id_unique" ON "_brand_v_version_web_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_photos_rules_order_idx" ON "_brand_v_version_photos_rules" USING btree ("_order");
  CREATE INDEX "_brand_v_version_photos_rules_parent_id_idx" ON "_brand_v_version_photos_rules" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_brand_v_version_photos_rules_locales_locale_parent_id_uniqu" ON "_brand_v_version_photos_rules_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_brand_v_version_version__status_idx" ON "_brand_v" USING btree ("version__status");
  CREATE INDEX "_brand_v_created_at_idx" ON "_brand_v" USING btree ("created_at");
  CREATE INDEX "_brand_v_updated_at_idx" ON "_brand_v" USING btree ("updated_at");
  CREATE INDEX "_brand_v_snapshot_idx" ON "_brand_v" USING btree ("snapshot");
  CREATE INDEX "_brand_v_published_locale_idx" ON "_brand_v" USING btree ("published_locale");
  CREATE INDEX "_brand_v_latest_idx" ON "_brand_v" USING btree ("latest");
  CREATE INDEX "_brand_v_autosave_idx" ON "_brand_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_brand_v_locales_locale_parent_id_unique" ON "_brand_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_brand_files_fk" FOREIGN KEY ("brand_files_id") REFERENCES "public"."brand_files"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_brand_files_id_idx" ON "payload_locked_documents_rels" USING btree ("brand_files_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand_files" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_files_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_logo_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_logo_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_logo_donts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_logo_donts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_colour_swatches" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_colour_swatches_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_components_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_components_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_voice_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_voice_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_web_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_web_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_photos_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_photos_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "brand_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_logo_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_logo_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_logo_donts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_logo_donts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_colour_swatches" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_colour_swatches_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_components_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_components_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_voice_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_voice_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_web_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_web_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_photos_rules" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_version_photos_rules_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_brand_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "brand_files" CASCADE;
  DROP TABLE "brand_files_locales" CASCADE;
  DROP TABLE "brand_logo_rules" CASCADE;
  DROP TABLE "brand_logo_rules_locales" CASCADE;
  DROP TABLE "brand_logo_donts" CASCADE;
  DROP TABLE "brand_logo_donts_locales" CASCADE;
  DROP TABLE "brand_colour_swatches" CASCADE;
  DROP TABLE "brand_colour_swatches_locales" CASCADE;
  DROP TABLE "brand_components_items" CASCADE;
  DROP TABLE "brand_components_items_locales" CASCADE;
  DROP TABLE "brand_voice_rules" CASCADE;
  DROP TABLE "brand_voice_rules_locales" CASCADE;
  DROP TABLE "brand_web_rules" CASCADE;
  DROP TABLE "brand_web_rules_locales" CASCADE;
  DROP TABLE "brand_photos_rules" CASCADE;
  DROP TABLE "brand_photos_rules_locales" CASCADE;
  DROP TABLE "brand" CASCADE;
  DROP TABLE "brand_locales" CASCADE;
  DROP TABLE "_brand_v_version_logo_rules" CASCADE;
  DROP TABLE "_brand_v_version_logo_rules_locales" CASCADE;
  DROP TABLE "_brand_v_version_logo_donts" CASCADE;
  DROP TABLE "_brand_v_version_logo_donts_locales" CASCADE;
  DROP TABLE "_brand_v_version_colour_swatches" CASCADE;
  DROP TABLE "_brand_v_version_colour_swatches_locales" CASCADE;
  DROP TABLE "_brand_v_version_components_items" CASCADE;
  DROP TABLE "_brand_v_version_components_items_locales" CASCADE;
  DROP TABLE "_brand_v_version_voice_rules" CASCADE;
  DROP TABLE "_brand_v_version_voice_rules_locales" CASCADE;
  DROP TABLE "_brand_v_version_web_rules" CASCADE;
  DROP TABLE "_brand_v_version_web_rules_locales" CASCADE;
  DROP TABLE "_brand_v_version_photos_rules" CASCADE;
  DROP TABLE "_brand_v_version_photos_rules_locales" CASCADE;
  DROP TABLE "_brand_v" CASCADE;
  DROP TABLE "_brand_v_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_brand_files_fk";
  
  DROP INDEX "payload_locked_documents_rels_brand_files_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "brand_files_id";
  DROP TYPE "public"."enum_brand_files_section";
  DROP TYPE "public"."enum_brand_colour_swatches_token";
  DROP TYPE "public"."enum_brand_components_items_key";
  DROP TYPE "public"."enum_brand_status";
  DROP TYPE "public"."enum__brand_v_version_colour_swatches_token";
  DROP TYPE "public"."enum__brand_v_version_components_items_key";
  DROP TYPE "public"."enum__brand_v_version_status";
  DROP TYPE "public"."enum__brand_v_published_locale";`)
}
