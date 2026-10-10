import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_committee_sites_blocks_cta_band_button_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum_committee_sites_blocks_cta_band_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_sites_blocks_image_text_link_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum_committee_sites_blocks_image_text_link_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_sites_blocks_image_text_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_committee_sites_blocks_image_text_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_committee_sites_blocks_carousel_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_committee_sites_blocks_quote_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_cta_band_button_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_cta_band_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_image_text_link_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_image_text_link_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_image_text_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_image_text_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_carousel_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum__committee_sites_v_blocks_quote_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_committee_pages_blocks_cta_band_button_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum_committee_pages_blocks_cta_band_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_pages_blocks_image_text_link_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum_committee_pages_blocks_image_text_link_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_pages_blocks_image_text_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_committee_pages_blocks_image_text_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_committee_pages_blocks_carousel_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_committee_pages_blocks_quote_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_committee_pages_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_committee_pages_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_committee_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_cta_band_button_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_cta_band_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_image_text_link_type" AS ENUM('internal', 'external', 'committeePage');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_image_text_link_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_image_text_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_image_text_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_carousel_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum__committee_pages_v_blocks_quote_tone" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum__committee_pages_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__committee_pages_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__committee_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__committee_pages_v_published_locale" AS ENUM('es', 'en', 'ca');
  CREATE TABLE "committee_sites_blocks_figures_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_figures_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_figures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_upcoming_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_upcoming_events_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_latest_posts_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_experiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_experiences_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_team_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_contact_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_join_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_join_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_exchange" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_exchange_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"button_type" "enum_committee_sites_blocks_cta_band_button_type" DEFAULT 'internal',
  	"button_page" "enum_committee_sites_blocks_cta_band_button_page",
  	"button_url" varchar,
  	"button_committee_page_id" integer,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_cta_band_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_cards_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_cards_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_committee_sites_blocks_image_text_link_type" DEFAULT 'internal',
  	"link_page" "enum_committee_sites_blocks_image_text_link_page",
  	"link_url" varchar,
  	"link_committee_page_id" integer,
  	"image_side" "enum_committee_sites_blocks_image_text_image_side" DEFAULT 'right',
  	"tone" "enum_committee_sites_blocks_image_text_tone" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_image_text_locales" (
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_carousel_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "committee_sites_blocks_carousel_images_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_committee_sites_blocks_carousel_tone" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"name" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_logos_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"photo_id" integer,
  	"tone" "enum_committee_sites_blocks_quote_tone" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"committee_pages_id" integer
  );
  
  CREATE TABLE "_committee_sites_v_blocks_figures_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_figures_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_figures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_upcoming_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_upcoming_events_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_latest_posts_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_experiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_experiences_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_team_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_contact_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_join_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_join_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_exchange" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_exchange_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"button_type" "enum__committee_sites_v_blocks_cta_band_button_type" DEFAULT 'internal',
  	"button_page" "enum__committee_sites_v_blocks_cta_band_button_page",
  	"button_url" varchar,
  	"button_committee_page_id" integer,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_cta_band_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_cards_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_cards_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__committee_sites_v_blocks_image_text_link_type" DEFAULT 'internal',
  	"link_page" "enum__committee_sites_v_blocks_image_text_link_page",
  	"link_url" varchar,
  	"link_committee_page_id" integer,
  	"image_side" "enum__committee_sites_v_blocks_image_text_image_side" DEFAULT 'right',
  	"tone" "enum__committee_sites_v_blocks_image_text_tone" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_image_text_locales" (
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_carousel_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_carousel_images_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__committee_sites_v_blocks_carousel_tone" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"name" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_logos_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"photo_id" integer,
  	"tone" "enum__committee_sites_v_blocks_quote_tone" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"committee_pages_id" integer
  );
  
  CREATE TABLE "committee_pages_blocks_figures_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_figures_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_figures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_upcoming_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_upcoming_events_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_latest_posts_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_experiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_experiences_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_team_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_contact_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_join_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_join_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_exchange" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_exchange_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"button_type" "enum_committee_pages_blocks_cta_band_button_type" DEFAULT 'internal',
  	"button_page" "enum_committee_pages_blocks_cta_band_button_page",
  	"button_url" varchar,
  	"button_committee_page_id" integer,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_cta_band_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_cards_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_cards_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_committee_pages_blocks_image_text_link_type" DEFAULT 'internal',
  	"link_page" "enum_committee_pages_blocks_image_text_link_page",
  	"link_url" varchar,
  	"link_committee_page_id" integer,
  	"image_side" "enum_committee_pages_blocks_image_text_image_side" DEFAULT 'right',
  	"tone" "enum_committee_pages_blocks_image_text_tone" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_image_text_locales" (
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_carousel_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "committee_pages_blocks_carousel_images_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_committee_pages_blocks_carousel_tone" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"name" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_logos_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"photo_id" integer,
  	"tone" "enum_committee_pages_blocks_quote_tone" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"committee_id" integer,
  	"hero_image_id" integer,
  	"hero_primary_cta_type" "enum_committee_pages_hero_primary_cta_type" DEFAULT 'internal',
  	"hero_primary_cta_page" "enum_committee_pages_hero_primary_cta_page",
  	"hero_primary_cta_url" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_committee_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "committee_pages_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"hero_primary_cta_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_figures_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_figures_stats_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_figures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_upcoming_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_upcoming_events_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_latest_posts_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_experiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_experiences_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_team_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_contact_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_join_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_join_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_exchange" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_exchange_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"button_type" "enum__committee_pages_v_blocks_cta_band_button_type" DEFAULT 'internal',
  	"button_page" "enum__committee_pages_v_blocks_cta_band_button_page",
  	"button_url" varchar,
  	"button_committee_page_id" integer,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_cta_band_locales" (
  	"heading" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_cards_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_cards_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__committee_pages_v_blocks_image_text_link_type" DEFAULT 'internal',
  	"link_page" "enum__committee_pages_v_blocks_image_text_link_page",
  	"link_url" varchar,
  	"link_committee_page_id" integer,
  	"image_side" "enum__committee_pages_v_blocks_image_text_image_side" DEFAULT 'right',
  	"tone" "enum__committee_pages_v_blocks_image_text_tone" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_image_text_locales" (
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_carousel_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_carousel_images_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__committee_pages_v_blocks_carousel_tone" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"name" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_logos_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"photo_id" integer,
  	"tone" "enum__committee_pages_v_blocks_quote_tone" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_committee_id" integer,
  	"version_hero_image_id" integer,
  	"version_hero_primary_cta_type" "enum__committee_pages_v_version_hero_primary_cta_type" DEFAULT 'internal',
  	"version_hero_primary_cta_page" "enum__committee_pages_v_version_hero_primary_cta_page",
  	"version_hero_primary_cta_url" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__committee_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__committee_pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_committee_pages_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_hero_primary_cta_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "committee_pages_id" integer;
  ALTER TABLE "committee_sites_blocks_figures_stats" ADD CONSTRAINT "committee_sites_blocks_figures_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_figures_stats_locales" ADD CONSTRAINT "committee_sites_blocks_figures_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_figures_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_figures" ADD CONSTRAINT "committee_sites_blocks_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_figures_locales" ADD CONSTRAINT "committee_sites_blocks_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_upcoming_events" ADD CONSTRAINT "committee_sites_blocks_upcoming_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_upcoming_events_locales" ADD CONSTRAINT "committee_sites_blocks_upcoming_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_upcoming_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_latest_posts" ADD CONSTRAINT "committee_sites_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_latest_posts_locales" ADD CONSTRAINT "committee_sites_blocks_latest_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_latest_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_experiences" ADD CONSTRAINT "committee_sites_blocks_experiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_experiences_locales" ADD CONSTRAINT "committee_sites_blocks_experiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_team" ADD CONSTRAINT "committee_sites_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_team_locales" ADD CONSTRAINT "committee_sites_blocks_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_contact" ADD CONSTRAINT "committee_sites_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_contact_locales" ADD CONSTRAINT "committee_sites_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_join_form" ADD CONSTRAINT "committee_sites_blocks_join_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_join_form_locales" ADD CONSTRAINT "committee_sites_blocks_join_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_join_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_exchange" ADD CONSTRAINT "committee_sites_blocks_exchange_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_exchange_locales" ADD CONSTRAINT "committee_sites_blocks_exchange_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_exchange"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cta_band" ADD CONSTRAINT "committee_sites_blocks_cta_band_button_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("button_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cta_band" ADD CONSTRAINT "committee_sites_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cta_band" ADD CONSTRAINT "committee_sites_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cta_band_locales" ADD CONSTRAINT "committee_sites_blocks_cta_band_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_cta_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cards_items" ADD CONSTRAINT "committee_sites_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cards_items_locales" ADD CONSTRAINT "committee_sites_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cards" ADD CONSTRAINT "committee_sites_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_cards_locales" ADD CONSTRAINT "committee_sites_blocks_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_image_text" ADD CONSTRAINT "committee_sites_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_image_text" ADD CONSTRAINT "committee_sites_blocks_image_text_link_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("link_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_image_text" ADD CONSTRAINT "committee_sites_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_image_text_locales" ADD CONSTRAINT "committee_sites_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_carousel_images" ADD CONSTRAINT "committee_sites_blocks_carousel_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_carousel_images" ADD CONSTRAINT "committee_sites_blocks_carousel_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_carousel_images_locales" ADD CONSTRAINT "committee_sites_blocks_carousel_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_carousel_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_carousel" ADD CONSTRAINT "committee_sites_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_carousel_locales" ADD CONSTRAINT "committee_sites_blocks_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_logos_logos" ADD CONSTRAINT "committee_sites_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_logos_logos" ADD CONSTRAINT "committee_sites_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_logos" ADD CONSTRAINT "committee_sites_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_logos_locales" ADD CONSTRAINT "committee_sites_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_quote" ADD CONSTRAINT "committee_sites_blocks_quote_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_quote" ADD CONSTRAINT "committee_sites_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_quote_locales" ADD CONSTRAINT "committee_sites_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_rels" ADD CONSTRAINT "committee_sites_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_rels" ADD CONSTRAINT "committee_sites_rels_committee_pages_fk" FOREIGN KEY ("committee_pages_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_figures_stats" ADD CONSTRAINT "_committee_sites_v_blocks_figures_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_figures_stats_locales" ADD CONSTRAINT "_committee_sites_v_blocks_figures_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_figures_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_figures" ADD CONSTRAINT "_committee_sites_v_blocks_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_figures_locales" ADD CONSTRAINT "_committee_sites_v_blocks_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_upcoming_events" ADD CONSTRAINT "_committee_sites_v_blocks_upcoming_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_upcoming_events_locales" ADD CONSTRAINT "_committee_sites_v_blocks_upcoming_events_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_upcoming_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_latest_posts" ADD CONSTRAINT "_committee_sites_v_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_latest_posts_locales" ADD CONSTRAINT "_committee_sites_v_blocks_latest_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_latest_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_experiences" ADD CONSTRAINT "_committee_sites_v_blocks_experiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_experiences_locales" ADD CONSTRAINT "_committee_sites_v_blocks_experiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_team" ADD CONSTRAINT "_committee_sites_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_team_locales" ADD CONSTRAINT "_committee_sites_v_blocks_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_contact" ADD CONSTRAINT "_committee_sites_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_contact_locales" ADD CONSTRAINT "_committee_sites_v_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_join_form" ADD CONSTRAINT "_committee_sites_v_blocks_join_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_join_form_locales" ADD CONSTRAINT "_committee_sites_v_blocks_join_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_join_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_exchange" ADD CONSTRAINT "_committee_sites_v_blocks_exchange_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_exchange_locales" ADD CONSTRAINT "_committee_sites_v_blocks_exchange_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_exchange"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cta_band" ADD CONSTRAINT "_committee_sites_v_blocks_cta_band_button_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("button_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cta_band" ADD CONSTRAINT "_committee_sites_v_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cta_band" ADD CONSTRAINT "_committee_sites_v_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cta_band_locales" ADD CONSTRAINT "_committee_sites_v_blocks_cta_band_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_cta_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cards_items" ADD CONSTRAINT "_committee_sites_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cards_items_locales" ADD CONSTRAINT "_committee_sites_v_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cards" ADD CONSTRAINT "_committee_sites_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_cards_locales" ADD CONSTRAINT "_committee_sites_v_blocks_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_image_text" ADD CONSTRAINT "_committee_sites_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_image_text" ADD CONSTRAINT "_committee_sites_v_blocks_image_text_link_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("link_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_image_text" ADD CONSTRAINT "_committee_sites_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_image_text_locales" ADD CONSTRAINT "_committee_sites_v_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_carousel_images" ADD CONSTRAINT "_committee_sites_v_blocks_carousel_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_carousel_images" ADD CONSTRAINT "_committee_sites_v_blocks_carousel_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_carousel_images_locales" ADD CONSTRAINT "_committee_sites_v_blocks_carousel_images_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_carousel_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_carousel" ADD CONSTRAINT "_committee_sites_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_carousel_locales" ADD CONSTRAINT "_committee_sites_v_blocks_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_logos_logos" ADD CONSTRAINT "_committee_sites_v_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_logos_logos" ADD CONSTRAINT "_committee_sites_v_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_logos" ADD CONSTRAINT "_committee_sites_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_logos_locales" ADD CONSTRAINT "_committee_sites_v_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_quote" ADD CONSTRAINT "_committee_sites_v_blocks_quote_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_quote" ADD CONSTRAINT "_committee_sites_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_quote_locales" ADD CONSTRAINT "_committee_sites_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_rels" ADD CONSTRAINT "_committee_sites_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_rels" ADD CONSTRAINT "_committee_sites_v_rels_committee_pages_fk" FOREIGN KEY ("committee_pages_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_figures_stats" ADD CONSTRAINT "committee_pages_blocks_figures_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_figures_stats_locales" ADD CONSTRAINT "committee_pages_blocks_figures_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_figures_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_figures" ADD CONSTRAINT "committee_pages_blocks_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_figures_locales" ADD CONSTRAINT "committee_pages_blocks_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_upcoming_events" ADD CONSTRAINT "committee_pages_blocks_upcoming_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_upcoming_events_locales" ADD CONSTRAINT "committee_pages_blocks_upcoming_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_upcoming_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_latest_posts" ADD CONSTRAINT "committee_pages_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_latest_posts_locales" ADD CONSTRAINT "committee_pages_blocks_latest_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_latest_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_experiences" ADD CONSTRAINT "committee_pages_blocks_experiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_experiences_locales" ADD CONSTRAINT "committee_pages_blocks_experiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_team" ADD CONSTRAINT "committee_pages_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_team_locales" ADD CONSTRAINT "committee_pages_blocks_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_contact" ADD CONSTRAINT "committee_pages_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_contact_locales" ADD CONSTRAINT "committee_pages_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_join_form" ADD CONSTRAINT "committee_pages_blocks_join_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_join_form_locales" ADD CONSTRAINT "committee_pages_blocks_join_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_join_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_exchange" ADD CONSTRAINT "committee_pages_blocks_exchange_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_exchange_locales" ADD CONSTRAINT "committee_pages_blocks_exchange_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_exchange"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cta_band" ADD CONSTRAINT "committee_pages_blocks_cta_band_button_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("button_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cta_band" ADD CONSTRAINT "committee_pages_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cta_band" ADD CONSTRAINT "committee_pages_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cta_band_locales" ADD CONSTRAINT "committee_pages_blocks_cta_band_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_cta_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cards_items" ADD CONSTRAINT "committee_pages_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cards_items_locales" ADD CONSTRAINT "committee_pages_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cards" ADD CONSTRAINT "committee_pages_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_cards_locales" ADD CONSTRAINT "committee_pages_blocks_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_image_text" ADD CONSTRAINT "committee_pages_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_image_text" ADD CONSTRAINT "committee_pages_blocks_image_text_link_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("link_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_image_text" ADD CONSTRAINT "committee_pages_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_image_text_locales" ADD CONSTRAINT "committee_pages_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_carousel_images" ADD CONSTRAINT "committee_pages_blocks_carousel_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_carousel_images" ADD CONSTRAINT "committee_pages_blocks_carousel_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_carousel_images_locales" ADD CONSTRAINT "committee_pages_blocks_carousel_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_carousel_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_carousel" ADD CONSTRAINT "committee_pages_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_carousel_locales" ADD CONSTRAINT "committee_pages_blocks_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_logos_logos" ADD CONSTRAINT "committee_pages_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_logos_logos" ADD CONSTRAINT "committee_pages_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_logos" ADD CONSTRAINT "committee_pages_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_logos_locales" ADD CONSTRAINT "committee_pages_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_quote" ADD CONSTRAINT "committee_pages_blocks_quote_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_quote" ADD CONSTRAINT "committee_pages_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_quote_locales" ADD CONSTRAINT "committee_pages_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages" ADD CONSTRAINT "committee_pages_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages" ADD CONSTRAINT "committee_pages_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages" ADD CONSTRAINT "committee_pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "committee_pages_locales" ADD CONSTRAINT "committee_pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_figures_stats" ADD CONSTRAINT "_committee_pages_v_blocks_figures_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_figures_stats_locales" ADD CONSTRAINT "_committee_pages_v_blocks_figures_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_figures_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_figures" ADD CONSTRAINT "_committee_pages_v_blocks_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_figures_locales" ADD CONSTRAINT "_committee_pages_v_blocks_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_upcoming_events" ADD CONSTRAINT "_committee_pages_v_blocks_upcoming_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_upcoming_events_locales" ADD CONSTRAINT "_committee_pages_v_blocks_upcoming_events_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_upcoming_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_latest_posts" ADD CONSTRAINT "_committee_pages_v_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_latest_posts_locales" ADD CONSTRAINT "_committee_pages_v_blocks_latest_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_latest_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_experiences" ADD CONSTRAINT "_committee_pages_v_blocks_experiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_experiences_locales" ADD CONSTRAINT "_committee_pages_v_blocks_experiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_team" ADD CONSTRAINT "_committee_pages_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_team_locales" ADD CONSTRAINT "_committee_pages_v_blocks_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_contact" ADD CONSTRAINT "_committee_pages_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_contact_locales" ADD CONSTRAINT "_committee_pages_v_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_join_form" ADD CONSTRAINT "_committee_pages_v_blocks_join_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_join_form_locales" ADD CONSTRAINT "_committee_pages_v_blocks_join_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_join_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_exchange" ADD CONSTRAINT "_committee_pages_v_blocks_exchange_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_exchange_locales" ADD CONSTRAINT "_committee_pages_v_blocks_exchange_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_exchange"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cta_band" ADD CONSTRAINT "_committee_pages_v_blocks_cta_band_button_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("button_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cta_band" ADD CONSTRAINT "_committee_pages_v_blocks_cta_band_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cta_band" ADD CONSTRAINT "_committee_pages_v_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cta_band_locales" ADD CONSTRAINT "_committee_pages_v_blocks_cta_band_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_cta_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cards_items" ADD CONSTRAINT "_committee_pages_v_blocks_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cards_items_locales" ADD CONSTRAINT "_committee_pages_v_blocks_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cards" ADD CONSTRAINT "_committee_pages_v_blocks_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_cards_locales" ADD CONSTRAINT "_committee_pages_v_blocks_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_image_text" ADD CONSTRAINT "_committee_pages_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_image_text" ADD CONSTRAINT "_committee_pages_v_blocks_image_text_link_committee_page_id_committee_pages_id_fk" FOREIGN KEY ("link_committee_page_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_image_text" ADD CONSTRAINT "_committee_pages_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_image_text_locales" ADD CONSTRAINT "_committee_pages_v_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_carousel_images" ADD CONSTRAINT "_committee_pages_v_blocks_carousel_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_carousel_images" ADD CONSTRAINT "_committee_pages_v_blocks_carousel_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_carousel_images_locales" ADD CONSTRAINT "_committee_pages_v_blocks_carousel_images_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_carousel_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_carousel" ADD CONSTRAINT "_committee_pages_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_carousel_locales" ADD CONSTRAINT "_committee_pages_v_blocks_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_logos_logos" ADD CONSTRAINT "_committee_pages_v_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_logos_logos" ADD CONSTRAINT "_committee_pages_v_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_logos" ADD CONSTRAINT "_committee_pages_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_logos_locales" ADD CONSTRAINT "_committee_pages_v_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_quote" ADD CONSTRAINT "_committee_pages_v_blocks_quote_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_quote" ADD CONSTRAINT "_committee_pages_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_quote_locales" ADD CONSTRAINT "_committee_pages_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v" ADD CONSTRAINT "_committee_pages_v_parent_id_committee_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v" ADD CONSTRAINT "_committee_pages_v_version_committee_id_committees_id_fk" FOREIGN KEY ("version_committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v" ADD CONSTRAINT "_committee_pages_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v" ADD CONSTRAINT "_committee_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_locales" ADD CONSTRAINT "_committee_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "committee_sites_blocks_figures_stats_order_idx" ON "committee_sites_blocks_figures_stats" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_figures_stats_parent_id_idx" ON "committee_sites_blocks_figures_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_figures_stats_locales_locale_parent_i" ON "committee_sites_blocks_figures_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_figures_order_idx" ON "committee_sites_blocks_figures" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_figures_parent_id_idx" ON "committee_sites_blocks_figures" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_figures_path_idx" ON "committee_sites_blocks_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_figures_locales_locale_parent_id_uniq" ON "committee_sites_blocks_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_upcoming_events_order_idx" ON "committee_sites_blocks_upcoming_events" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_upcoming_events_parent_id_idx" ON "committee_sites_blocks_upcoming_events" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_upcoming_events_path_idx" ON "committee_sites_blocks_upcoming_events" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_upcoming_events_locales_locale_parent" ON "committee_sites_blocks_upcoming_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_latest_posts_order_idx" ON "committee_sites_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_latest_posts_parent_id_idx" ON "committee_sites_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_latest_posts_path_idx" ON "committee_sites_blocks_latest_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_latest_posts_locales_locale_parent_id" ON "committee_sites_blocks_latest_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_experiences_order_idx" ON "committee_sites_blocks_experiences" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_experiences_parent_id_idx" ON "committee_sites_blocks_experiences" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_experiences_path_idx" ON "committee_sites_blocks_experiences" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_experiences_locales_locale_parent_id_" ON "committee_sites_blocks_experiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_team_order_idx" ON "committee_sites_blocks_team" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_team_parent_id_idx" ON "committee_sites_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_team_path_idx" ON "committee_sites_blocks_team" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_team_locales_locale_parent_id_unique" ON "committee_sites_blocks_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_contact_order_idx" ON "committee_sites_blocks_contact" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_contact_parent_id_idx" ON "committee_sites_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_contact_path_idx" ON "committee_sites_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_contact_locales_locale_parent_id_uniq" ON "committee_sites_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_join_form_order_idx" ON "committee_sites_blocks_join_form" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_join_form_parent_id_idx" ON "committee_sites_blocks_join_form" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_join_form_path_idx" ON "committee_sites_blocks_join_form" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_join_form_locales_locale_parent_id_un" ON "committee_sites_blocks_join_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_exchange_order_idx" ON "committee_sites_blocks_exchange" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_exchange_parent_id_idx" ON "committee_sites_blocks_exchange" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_exchange_path_idx" ON "committee_sites_blocks_exchange" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_exchange_locales_locale_parent_id_uni" ON "committee_sites_blocks_exchange_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_cta_band_order_idx" ON "committee_sites_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_cta_band_parent_id_idx" ON "committee_sites_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_cta_band_path_idx" ON "committee_sites_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "committee_sites_blocks_cta_band_button_button_committee__idx" ON "committee_sites_blocks_cta_band" USING btree ("button_committee_page_id");
  CREATE INDEX "committee_sites_blocks_cta_band_image_idx" ON "committee_sites_blocks_cta_band" USING btree ("image_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_cta_band_locales_locale_parent_id_uni" ON "committee_sites_blocks_cta_band_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_cards_items_order_idx" ON "committee_sites_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_cards_items_parent_id_idx" ON "committee_sites_blocks_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_cards_items_locales_locale_parent_id_" ON "committee_sites_blocks_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_cards_order_idx" ON "committee_sites_blocks_cards" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_cards_parent_id_idx" ON "committee_sites_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_cards_path_idx" ON "committee_sites_blocks_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_cards_locales_locale_parent_id_unique" ON "committee_sites_blocks_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_image_text_order_idx" ON "committee_sites_blocks_image_text" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_image_text_parent_id_idx" ON "committee_sites_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_image_text_path_idx" ON "committee_sites_blocks_image_text" USING btree ("_path");
  CREATE INDEX "committee_sites_blocks_image_text_image_idx" ON "committee_sites_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "committee_sites_blocks_image_text_link_link_committee_pa_idx" ON "committee_sites_blocks_image_text" USING btree ("link_committee_page_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_image_text_locales_locale_parent_id_u" ON "committee_sites_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_carousel_images_order_idx" ON "committee_sites_blocks_carousel_images" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_carousel_images_parent_id_idx" ON "committee_sites_blocks_carousel_images" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_carousel_images_image_idx" ON "committee_sites_blocks_carousel_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_carousel_images_locales_locale_parent" ON "committee_sites_blocks_carousel_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_carousel_order_idx" ON "committee_sites_blocks_carousel" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_carousel_parent_id_idx" ON "committee_sites_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_carousel_path_idx" ON "committee_sites_blocks_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_carousel_locales_locale_parent_id_uni" ON "committee_sites_blocks_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_logos_logos_order_idx" ON "committee_sites_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_logos_logos_parent_id_idx" ON "committee_sites_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_logos_logos_image_idx" ON "committee_sites_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "committee_sites_blocks_logos_order_idx" ON "committee_sites_blocks_logos" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_logos_parent_id_idx" ON "committee_sites_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_logos_path_idx" ON "committee_sites_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_logos_locales_locale_parent_id_unique" ON "committee_sites_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_quote_order_idx" ON "committee_sites_blocks_quote" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_quote_parent_id_idx" ON "committee_sites_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_quote_path_idx" ON "committee_sites_blocks_quote" USING btree ("_path");
  CREATE INDEX "committee_sites_blocks_quote_photo_idx" ON "committee_sites_blocks_quote" USING btree ("photo_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_quote_locales_locale_parent_id_unique" ON "committee_sites_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_rels_order_idx" ON "committee_sites_rels" USING btree ("order");
  CREATE INDEX "committee_sites_rels_parent_idx" ON "committee_sites_rels" USING btree ("parent_id");
  CREATE INDEX "committee_sites_rels_path_idx" ON "committee_sites_rels" USING btree ("path");
  CREATE INDEX "committee_sites_rels_committee_pages_id_idx" ON "committee_sites_rels" USING btree ("committee_pages_id");
  CREATE INDEX "_committee_sites_v_blocks_figures_stats_order_idx" ON "_committee_sites_v_blocks_figures_stats" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_figures_stats_parent_id_idx" ON "_committee_sites_v_blocks_figures_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_figures_stats_locales_locale_paren" ON "_committee_sites_v_blocks_figures_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_figures_order_idx" ON "_committee_sites_v_blocks_figures" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_figures_parent_id_idx" ON "_committee_sites_v_blocks_figures" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_figures_path_idx" ON "_committee_sites_v_blocks_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_figures_locales_locale_parent_id_u" ON "_committee_sites_v_blocks_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_upcoming_events_order_idx" ON "_committee_sites_v_blocks_upcoming_events" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_upcoming_events_parent_id_idx" ON "_committee_sites_v_blocks_upcoming_events" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_upcoming_events_path_idx" ON "_committee_sites_v_blocks_upcoming_events" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_upcoming_events_locales_locale_par" ON "_committee_sites_v_blocks_upcoming_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_latest_posts_order_idx" ON "_committee_sites_v_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_latest_posts_parent_id_idx" ON "_committee_sites_v_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_latest_posts_path_idx" ON "_committee_sites_v_blocks_latest_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_latest_posts_locales_locale_parent" ON "_committee_sites_v_blocks_latest_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_experiences_order_idx" ON "_committee_sites_v_blocks_experiences" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_experiences_parent_id_idx" ON "_committee_sites_v_blocks_experiences" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_experiences_path_idx" ON "_committee_sites_v_blocks_experiences" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_experiences_locales_locale_parent_" ON "_committee_sites_v_blocks_experiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_team_order_idx" ON "_committee_sites_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_team_parent_id_idx" ON "_committee_sites_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_team_path_idx" ON "_committee_sites_v_blocks_team" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_team_locales_locale_parent_id_uniq" ON "_committee_sites_v_blocks_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_contact_order_idx" ON "_committee_sites_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_contact_parent_id_idx" ON "_committee_sites_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_contact_path_idx" ON "_committee_sites_v_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_contact_locales_locale_parent_id_u" ON "_committee_sites_v_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_join_form_order_idx" ON "_committee_sites_v_blocks_join_form" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_join_form_parent_id_idx" ON "_committee_sites_v_blocks_join_form" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_join_form_path_idx" ON "_committee_sites_v_blocks_join_form" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_join_form_locales_locale_parent_id" ON "_committee_sites_v_blocks_join_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_exchange_order_idx" ON "_committee_sites_v_blocks_exchange" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_exchange_parent_id_idx" ON "_committee_sites_v_blocks_exchange" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_exchange_path_idx" ON "_committee_sites_v_blocks_exchange" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_exchange_locales_locale_parent_id_" ON "_committee_sites_v_blocks_exchange_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_cta_band_order_idx" ON "_committee_sites_v_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_cta_band_parent_id_idx" ON "_committee_sites_v_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_cta_band_path_idx" ON "_committee_sites_v_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "_committee_sites_v_blocks_cta_band_button_button_committ_idx" ON "_committee_sites_v_blocks_cta_band" USING btree ("button_committee_page_id");
  CREATE INDEX "_committee_sites_v_blocks_cta_band_image_idx" ON "_committee_sites_v_blocks_cta_band" USING btree ("image_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_cta_band_locales_locale_parent_id_" ON "_committee_sites_v_blocks_cta_band_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_cards_items_order_idx" ON "_committee_sites_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_cards_items_parent_id_idx" ON "_committee_sites_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_cards_items_locales_locale_parent_" ON "_committee_sites_v_blocks_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_cards_order_idx" ON "_committee_sites_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_cards_parent_id_idx" ON "_committee_sites_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_cards_path_idx" ON "_committee_sites_v_blocks_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_cards_locales_locale_parent_id_uni" ON "_committee_sites_v_blocks_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_image_text_order_idx" ON "_committee_sites_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_image_text_parent_id_idx" ON "_committee_sites_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_image_text_path_idx" ON "_committee_sites_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_committee_sites_v_blocks_image_text_image_idx" ON "_committee_sites_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_committee_sites_v_blocks_image_text_link_link_committee_idx" ON "_committee_sites_v_blocks_image_text" USING btree ("link_committee_page_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_image_text_locales_locale_parent_i" ON "_committee_sites_v_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_carousel_images_order_idx" ON "_committee_sites_v_blocks_carousel_images" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_carousel_images_parent_id_idx" ON "_committee_sites_v_blocks_carousel_images" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_carousel_images_image_idx" ON "_committee_sites_v_blocks_carousel_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_carousel_images_locales_locale_par" ON "_committee_sites_v_blocks_carousel_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_carousel_order_idx" ON "_committee_sites_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_carousel_parent_id_idx" ON "_committee_sites_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_carousel_path_idx" ON "_committee_sites_v_blocks_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_carousel_locales_locale_parent_id_" ON "_committee_sites_v_blocks_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_logos_logos_order_idx" ON "_committee_sites_v_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_logos_logos_parent_id_idx" ON "_committee_sites_v_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_logos_logos_image_idx" ON "_committee_sites_v_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "_committee_sites_v_blocks_logos_order_idx" ON "_committee_sites_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_logos_parent_id_idx" ON "_committee_sites_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_logos_path_idx" ON "_committee_sites_v_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_logos_locales_locale_parent_id_uni" ON "_committee_sites_v_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_quote_order_idx" ON "_committee_sites_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_quote_parent_id_idx" ON "_committee_sites_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_quote_path_idx" ON "_committee_sites_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_committee_sites_v_blocks_quote_photo_idx" ON "_committee_sites_v_blocks_quote" USING btree ("photo_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_quote_locales_locale_parent_id_uni" ON "_committee_sites_v_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_rels_order_idx" ON "_committee_sites_v_rels" USING btree ("order");
  CREATE INDEX "_committee_sites_v_rels_parent_idx" ON "_committee_sites_v_rels" USING btree ("parent_id");
  CREATE INDEX "_committee_sites_v_rels_path_idx" ON "_committee_sites_v_rels" USING btree ("path");
  CREATE INDEX "_committee_sites_v_rels_committee_pages_id_idx" ON "_committee_sites_v_rels" USING btree ("committee_pages_id");
  CREATE INDEX "committee_pages_blocks_figures_stats_order_idx" ON "committee_pages_blocks_figures_stats" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_figures_stats_parent_id_idx" ON "committee_pages_blocks_figures_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_figures_stats_locales_locale_parent_i" ON "committee_pages_blocks_figures_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_figures_order_idx" ON "committee_pages_blocks_figures" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_figures_parent_id_idx" ON "committee_pages_blocks_figures" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_figures_path_idx" ON "committee_pages_blocks_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_figures_locales_locale_parent_id_uniq" ON "committee_pages_blocks_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_upcoming_events_order_idx" ON "committee_pages_blocks_upcoming_events" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_upcoming_events_parent_id_idx" ON "committee_pages_blocks_upcoming_events" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_upcoming_events_path_idx" ON "committee_pages_blocks_upcoming_events" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_upcoming_events_locales_locale_parent" ON "committee_pages_blocks_upcoming_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_latest_posts_order_idx" ON "committee_pages_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_latest_posts_parent_id_idx" ON "committee_pages_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_latest_posts_path_idx" ON "committee_pages_blocks_latest_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_latest_posts_locales_locale_parent_id" ON "committee_pages_blocks_latest_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_experiences_order_idx" ON "committee_pages_blocks_experiences" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_experiences_parent_id_idx" ON "committee_pages_blocks_experiences" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_experiences_path_idx" ON "committee_pages_blocks_experiences" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_experiences_locales_locale_parent_id_" ON "committee_pages_blocks_experiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_team_order_idx" ON "committee_pages_blocks_team" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_team_parent_id_idx" ON "committee_pages_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_team_path_idx" ON "committee_pages_blocks_team" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_team_locales_locale_parent_id_unique" ON "committee_pages_blocks_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_contact_order_idx" ON "committee_pages_blocks_contact" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_contact_parent_id_idx" ON "committee_pages_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_contact_path_idx" ON "committee_pages_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_contact_locales_locale_parent_id_uniq" ON "committee_pages_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_join_form_order_idx" ON "committee_pages_blocks_join_form" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_join_form_parent_id_idx" ON "committee_pages_blocks_join_form" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_join_form_path_idx" ON "committee_pages_blocks_join_form" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_join_form_locales_locale_parent_id_un" ON "committee_pages_blocks_join_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_exchange_order_idx" ON "committee_pages_blocks_exchange" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_exchange_parent_id_idx" ON "committee_pages_blocks_exchange" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_exchange_path_idx" ON "committee_pages_blocks_exchange" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_exchange_locales_locale_parent_id_uni" ON "committee_pages_blocks_exchange_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_cta_band_order_idx" ON "committee_pages_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_cta_band_parent_id_idx" ON "committee_pages_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_cta_band_path_idx" ON "committee_pages_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "committee_pages_blocks_cta_band_button_button_committee__idx" ON "committee_pages_blocks_cta_band" USING btree ("button_committee_page_id");
  CREATE INDEX "committee_pages_blocks_cta_band_image_idx" ON "committee_pages_blocks_cta_band" USING btree ("image_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_cta_band_locales_locale_parent_id_uni" ON "committee_pages_blocks_cta_band_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_cards_items_order_idx" ON "committee_pages_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_cards_items_parent_id_idx" ON "committee_pages_blocks_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_cards_items_locales_locale_parent_id_" ON "committee_pages_blocks_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_cards_order_idx" ON "committee_pages_blocks_cards" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_cards_parent_id_idx" ON "committee_pages_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_cards_path_idx" ON "committee_pages_blocks_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_cards_locales_locale_parent_id_unique" ON "committee_pages_blocks_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_image_text_order_idx" ON "committee_pages_blocks_image_text" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_image_text_parent_id_idx" ON "committee_pages_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_image_text_path_idx" ON "committee_pages_blocks_image_text" USING btree ("_path");
  CREATE INDEX "committee_pages_blocks_image_text_image_idx" ON "committee_pages_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "committee_pages_blocks_image_text_link_link_committee_pa_idx" ON "committee_pages_blocks_image_text" USING btree ("link_committee_page_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_image_text_locales_locale_parent_id_u" ON "committee_pages_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_carousel_images_order_idx" ON "committee_pages_blocks_carousel_images" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_carousel_images_parent_id_idx" ON "committee_pages_blocks_carousel_images" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_carousel_images_image_idx" ON "committee_pages_blocks_carousel_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_carousel_images_locales_locale_parent" ON "committee_pages_blocks_carousel_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_carousel_order_idx" ON "committee_pages_blocks_carousel" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_carousel_parent_id_idx" ON "committee_pages_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_carousel_path_idx" ON "committee_pages_blocks_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_carousel_locales_locale_parent_id_uni" ON "committee_pages_blocks_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_logos_logos_order_idx" ON "committee_pages_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_logos_logos_parent_id_idx" ON "committee_pages_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_logos_logos_image_idx" ON "committee_pages_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "committee_pages_blocks_logos_order_idx" ON "committee_pages_blocks_logos" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_logos_parent_id_idx" ON "committee_pages_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_logos_path_idx" ON "committee_pages_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_logos_locales_locale_parent_id_unique" ON "committee_pages_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_quote_order_idx" ON "committee_pages_blocks_quote" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_quote_parent_id_idx" ON "committee_pages_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_quote_path_idx" ON "committee_pages_blocks_quote" USING btree ("_path");
  CREATE INDEX "committee_pages_blocks_quote_photo_idx" ON "committee_pages_blocks_quote" USING btree ("photo_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_quote_locales_locale_parent_id_unique" ON "committee_pages_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_committee_idx" ON "committee_pages" USING btree ("committee_id");
  CREATE INDEX "committee_pages_hero_hero_image_idx" ON "committee_pages" USING btree ("hero_image_id");
  CREATE INDEX "committee_pages_seo_seo_image_idx" ON "committee_pages" USING btree ("seo_image_id");
  CREATE INDEX "committee_pages_updated_at_idx" ON "committee_pages" USING btree ("updated_at");
  CREATE INDEX "committee_pages_created_at_idx" ON "committee_pages" USING btree ("created_at");
  CREATE INDEX "committee_pages_deleted_at_idx" ON "committee_pages" USING btree ("deleted_at");
  CREATE INDEX "committee_pages__status_idx" ON "committee_pages" USING btree ("_status");
  CREATE INDEX "committee_pages_slug_idx" ON "committee_pages_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "committee_pages_locales_locale_parent_id_unique" ON "committee_pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_figures_stats_order_idx" ON "_committee_pages_v_blocks_figures_stats" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_figures_stats_parent_id_idx" ON "_committee_pages_v_blocks_figures_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_figures_stats_locales_locale_paren" ON "_committee_pages_v_blocks_figures_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_figures_order_idx" ON "_committee_pages_v_blocks_figures" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_figures_parent_id_idx" ON "_committee_pages_v_blocks_figures" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_figures_path_idx" ON "_committee_pages_v_blocks_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_figures_locales_locale_parent_id_u" ON "_committee_pages_v_blocks_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_upcoming_events_order_idx" ON "_committee_pages_v_blocks_upcoming_events" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_upcoming_events_parent_id_idx" ON "_committee_pages_v_blocks_upcoming_events" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_upcoming_events_path_idx" ON "_committee_pages_v_blocks_upcoming_events" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_upcoming_events_locales_locale_par" ON "_committee_pages_v_blocks_upcoming_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_latest_posts_order_idx" ON "_committee_pages_v_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_latest_posts_parent_id_idx" ON "_committee_pages_v_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_latest_posts_path_idx" ON "_committee_pages_v_blocks_latest_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_latest_posts_locales_locale_parent" ON "_committee_pages_v_blocks_latest_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_experiences_order_idx" ON "_committee_pages_v_blocks_experiences" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_experiences_parent_id_idx" ON "_committee_pages_v_blocks_experiences" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_experiences_path_idx" ON "_committee_pages_v_blocks_experiences" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_experiences_locales_locale_parent_" ON "_committee_pages_v_blocks_experiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_team_order_idx" ON "_committee_pages_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_team_parent_id_idx" ON "_committee_pages_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_team_path_idx" ON "_committee_pages_v_blocks_team" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_team_locales_locale_parent_id_uniq" ON "_committee_pages_v_blocks_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_contact_order_idx" ON "_committee_pages_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_contact_parent_id_idx" ON "_committee_pages_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_contact_path_idx" ON "_committee_pages_v_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_contact_locales_locale_parent_id_u" ON "_committee_pages_v_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_join_form_order_idx" ON "_committee_pages_v_blocks_join_form" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_join_form_parent_id_idx" ON "_committee_pages_v_blocks_join_form" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_join_form_path_idx" ON "_committee_pages_v_blocks_join_form" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_join_form_locales_locale_parent_id" ON "_committee_pages_v_blocks_join_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_exchange_order_idx" ON "_committee_pages_v_blocks_exchange" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_exchange_parent_id_idx" ON "_committee_pages_v_blocks_exchange" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_exchange_path_idx" ON "_committee_pages_v_blocks_exchange" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_exchange_locales_locale_parent_id_" ON "_committee_pages_v_blocks_exchange_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_cta_band_order_idx" ON "_committee_pages_v_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_cta_band_parent_id_idx" ON "_committee_pages_v_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_cta_band_path_idx" ON "_committee_pages_v_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "_committee_pages_v_blocks_cta_band_button_button_committ_idx" ON "_committee_pages_v_blocks_cta_band" USING btree ("button_committee_page_id");
  CREATE INDEX "_committee_pages_v_blocks_cta_band_image_idx" ON "_committee_pages_v_blocks_cta_band" USING btree ("image_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_cta_band_locales_locale_parent_id_" ON "_committee_pages_v_blocks_cta_band_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_cards_items_order_idx" ON "_committee_pages_v_blocks_cards_items" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_cards_items_parent_id_idx" ON "_committee_pages_v_blocks_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_cards_items_locales_locale_parent_" ON "_committee_pages_v_blocks_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_cards_order_idx" ON "_committee_pages_v_blocks_cards" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_cards_parent_id_idx" ON "_committee_pages_v_blocks_cards" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_cards_path_idx" ON "_committee_pages_v_blocks_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_cards_locales_locale_parent_id_uni" ON "_committee_pages_v_blocks_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_image_text_order_idx" ON "_committee_pages_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_image_text_parent_id_idx" ON "_committee_pages_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_image_text_path_idx" ON "_committee_pages_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_committee_pages_v_blocks_image_text_image_idx" ON "_committee_pages_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_committee_pages_v_blocks_image_text_link_link_committee_idx" ON "_committee_pages_v_blocks_image_text" USING btree ("link_committee_page_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_image_text_locales_locale_parent_i" ON "_committee_pages_v_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_carousel_images_order_idx" ON "_committee_pages_v_blocks_carousel_images" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_carousel_images_parent_id_idx" ON "_committee_pages_v_blocks_carousel_images" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_carousel_images_image_idx" ON "_committee_pages_v_blocks_carousel_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_carousel_images_locales_locale_par" ON "_committee_pages_v_blocks_carousel_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_carousel_order_idx" ON "_committee_pages_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_carousel_parent_id_idx" ON "_committee_pages_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_carousel_path_idx" ON "_committee_pages_v_blocks_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_carousel_locales_locale_parent_id_" ON "_committee_pages_v_blocks_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_logos_logos_order_idx" ON "_committee_pages_v_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_logos_logos_parent_id_idx" ON "_committee_pages_v_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_logos_logos_image_idx" ON "_committee_pages_v_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "_committee_pages_v_blocks_logos_order_idx" ON "_committee_pages_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_logos_parent_id_idx" ON "_committee_pages_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_logos_path_idx" ON "_committee_pages_v_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_logos_locales_locale_parent_id_uni" ON "_committee_pages_v_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_quote_order_idx" ON "_committee_pages_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_quote_parent_id_idx" ON "_committee_pages_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_quote_path_idx" ON "_committee_pages_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_committee_pages_v_blocks_quote_photo_idx" ON "_committee_pages_v_blocks_quote" USING btree ("photo_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_quote_locales_locale_parent_id_uni" ON "_committee_pages_v_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_parent_idx" ON "_committee_pages_v" USING btree ("parent_id");
  CREATE INDEX "_committee_pages_v_version_version_committee_idx" ON "_committee_pages_v" USING btree ("version_committee_id");
  CREATE INDEX "_committee_pages_v_version_hero_version_hero_image_idx" ON "_committee_pages_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_committee_pages_v_version_seo_version_seo_image_idx" ON "_committee_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_committee_pages_v_version_version_updated_at_idx" ON "_committee_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_committee_pages_v_version_version_created_at_idx" ON "_committee_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_committee_pages_v_version_version_deleted_at_idx" ON "_committee_pages_v" USING btree ("version_deleted_at");
  CREATE INDEX "_committee_pages_v_version_version__status_idx" ON "_committee_pages_v" USING btree ("version__status");
  CREATE INDEX "_committee_pages_v_created_at_idx" ON "_committee_pages_v" USING btree ("created_at");
  CREATE INDEX "_committee_pages_v_updated_at_idx" ON "_committee_pages_v" USING btree ("updated_at");
  CREATE INDEX "_committee_pages_v_snapshot_idx" ON "_committee_pages_v" USING btree ("snapshot");
  CREATE INDEX "_committee_pages_v_published_locale_idx" ON "_committee_pages_v" USING btree ("published_locale");
  CREATE INDEX "_committee_pages_v_latest_idx" ON "_committee_pages_v" USING btree ("latest");
  CREATE INDEX "_committee_pages_v_autosave_idx" ON "_committee_pages_v" USING btree ("autosave");
  CREATE INDEX "_committee_pages_v_version_version_slug_idx" ON "_committee_pages_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_committee_pages_v_locales_locale_parent_id_unique" ON "_committee_pages_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_committee_pages_fk" FOREIGN KEY ("committee_pages_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_committee_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("committee_pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "committee_sites_blocks_figures_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_figures_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_upcoming_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_upcoming_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_latest_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_latest_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_experiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_experiences_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_team_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_join_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_join_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_exchange" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_exchange_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_cta_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_cta_band_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_carousel_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_carousel_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_logos_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_logos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_sites_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_figures_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_figures_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_upcoming_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_upcoming_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_latest_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_latest_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_experiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_experiences_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_team_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_join_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_join_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_exchange" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_exchange_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_cta_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_cta_band_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_carousel_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_carousel_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_logos_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_logos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_sites_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_figures_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_figures_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_upcoming_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_upcoming_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_latest_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_latest_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_experiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_experiences_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_team_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_join_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_join_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_exchange" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_exchange_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_cta_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_cta_band_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_carousel_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_carousel_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_logos_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_logos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "committee_pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_figures_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_figures_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_upcoming_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_upcoming_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_latest_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_latest_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_experiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_experiences_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_team_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_join_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_join_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_exchange" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_exchange_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_cta_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_cta_band_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_carousel_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_carousel_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_logos_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_logos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_committee_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "committee_sites_blocks_figures_stats" CASCADE;
  DROP TABLE "committee_sites_blocks_figures_stats_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_figures" CASCADE;
  DROP TABLE "committee_sites_blocks_figures_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_upcoming_events" CASCADE;
  DROP TABLE "committee_sites_blocks_upcoming_events_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_latest_posts" CASCADE;
  DROP TABLE "committee_sites_blocks_latest_posts_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_experiences" CASCADE;
  DROP TABLE "committee_sites_blocks_experiences_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_team" CASCADE;
  DROP TABLE "committee_sites_blocks_team_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_contact" CASCADE;
  DROP TABLE "committee_sites_blocks_contact_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_join_form" CASCADE;
  DROP TABLE "committee_sites_blocks_join_form_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_exchange" CASCADE;
  DROP TABLE "committee_sites_blocks_exchange_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_cta_band" CASCADE;
  DROP TABLE "committee_sites_blocks_cta_band_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_cards_items" CASCADE;
  DROP TABLE "committee_sites_blocks_cards_items_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_cards" CASCADE;
  DROP TABLE "committee_sites_blocks_cards_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_image_text" CASCADE;
  DROP TABLE "committee_sites_blocks_image_text_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_carousel_images" CASCADE;
  DROP TABLE "committee_sites_blocks_carousel_images_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_carousel" CASCADE;
  DROP TABLE "committee_sites_blocks_carousel_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_logos_logos" CASCADE;
  DROP TABLE "committee_sites_blocks_logos" CASCADE;
  DROP TABLE "committee_sites_blocks_logos_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_quote" CASCADE;
  DROP TABLE "committee_sites_blocks_quote_locales" CASCADE;
  DROP TABLE "committee_sites_rels" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_figures_stats" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_figures_stats_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_figures" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_figures_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_upcoming_events" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_upcoming_events_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_latest_posts" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_latest_posts_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_experiences" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_experiences_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_team" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_team_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_contact" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_contact_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_join_form" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_join_form_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_exchange" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_exchange_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_cta_band" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_cta_band_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_cards_items" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_cards_items_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_cards" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_cards_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_image_text" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_image_text_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_carousel_images" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_carousel_images_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_carousel" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_carousel_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_logos_logos" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_logos" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_logos_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_quote" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_committee_sites_v_rels" CASCADE;
  DROP TABLE "committee_pages_blocks_figures_stats" CASCADE;
  DROP TABLE "committee_pages_blocks_figures_stats_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_figures" CASCADE;
  DROP TABLE "committee_pages_blocks_figures_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_upcoming_events" CASCADE;
  DROP TABLE "committee_pages_blocks_upcoming_events_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_latest_posts" CASCADE;
  DROP TABLE "committee_pages_blocks_latest_posts_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_experiences" CASCADE;
  DROP TABLE "committee_pages_blocks_experiences_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_team" CASCADE;
  DROP TABLE "committee_pages_blocks_team_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_contact" CASCADE;
  DROP TABLE "committee_pages_blocks_contact_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_join_form" CASCADE;
  DROP TABLE "committee_pages_blocks_join_form_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_exchange" CASCADE;
  DROP TABLE "committee_pages_blocks_exchange_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_cta_band" CASCADE;
  DROP TABLE "committee_pages_blocks_cta_band_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_cards_items" CASCADE;
  DROP TABLE "committee_pages_blocks_cards_items_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_cards" CASCADE;
  DROP TABLE "committee_pages_blocks_cards_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_image_text" CASCADE;
  DROP TABLE "committee_pages_blocks_image_text_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_carousel_images" CASCADE;
  DROP TABLE "committee_pages_blocks_carousel_images_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_carousel" CASCADE;
  DROP TABLE "committee_pages_blocks_carousel_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_logos_logos" CASCADE;
  DROP TABLE "committee_pages_blocks_logos" CASCADE;
  DROP TABLE "committee_pages_blocks_logos_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_quote" CASCADE;
  DROP TABLE "committee_pages_blocks_quote_locales" CASCADE;
  DROP TABLE "committee_pages" CASCADE;
  DROP TABLE "committee_pages_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_figures_stats" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_figures_stats_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_figures" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_figures_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_upcoming_events" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_upcoming_events_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_latest_posts" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_latest_posts_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_experiences" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_experiences_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_team" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_team_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_contact" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_contact_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_join_form" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_join_form_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_exchange" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_exchange_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_cta_band" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_cta_band_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_cards_items" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_cards_items_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_cards" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_cards_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_image_text" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_image_text_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_carousel_images" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_carousel_images_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_carousel" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_carousel_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_logos_logos" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_logos" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_logos_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_quote" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_committee_pages_v" CASCADE;
  DROP TABLE "_committee_pages_v_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_committee_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_committee_pages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "committee_pages_id";
  DROP TYPE "public"."enum_committee_sites_blocks_cta_band_button_type";
  DROP TYPE "public"."enum_committee_sites_blocks_cta_band_button_page";
  DROP TYPE "public"."enum_committee_sites_blocks_image_text_link_type";
  DROP TYPE "public"."enum_committee_sites_blocks_image_text_link_page";
  DROP TYPE "public"."enum_committee_sites_blocks_image_text_image_side";
  DROP TYPE "public"."enum_committee_sites_blocks_image_text_tone";
  DROP TYPE "public"."enum_committee_sites_blocks_carousel_tone";
  DROP TYPE "public"."enum_committee_sites_blocks_quote_tone";
  DROP TYPE "public"."enum__committee_sites_v_blocks_cta_band_button_type";
  DROP TYPE "public"."enum__committee_sites_v_blocks_cta_band_button_page";
  DROP TYPE "public"."enum__committee_sites_v_blocks_image_text_link_type";
  DROP TYPE "public"."enum__committee_sites_v_blocks_image_text_link_page";
  DROP TYPE "public"."enum__committee_sites_v_blocks_image_text_image_side";
  DROP TYPE "public"."enum__committee_sites_v_blocks_image_text_tone";
  DROP TYPE "public"."enum__committee_sites_v_blocks_carousel_tone";
  DROP TYPE "public"."enum__committee_sites_v_blocks_quote_tone";
  DROP TYPE "public"."enum_committee_pages_blocks_cta_band_button_type";
  DROP TYPE "public"."enum_committee_pages_blocks_cta_band_button_page";
  DROP TYPE "public"."enum_committee_pages_blocks_image_text_link_type";
  DROP TYPE "public"."enum_committee_pages_blocks_image_text_link_page";
  DROP TYPE "public"."enum_committee_pages_blocks_image_text_image_side";
  DROP TYPE "public"."enum_committee_pages_blocks_image_text_tone";
  DROP TYPE "public"."enum_committee_pages_blocks_carousel_tone";
  DROP TYPE "public"."enum_committee_pages_blocks_quote_tone";
  DROP TYPE "public"."enum_committee_pages_hero_primary_cta_type";
  DROP TYPE "public"."enum_committee_pages_hero_primary_cta_page";
  DROP TYPE "public"."enum_committee_pages_status";
  DROP TYPE "public"."enum__committee_pages_v_blocks_cta_band_button_type";
  DROP TYPE "public"."enum__committee_pages_v_blocks_cta_band_button_page";
  DROP TYPE "public"."enum__committee_pages_v_blocks_image_text_link_type";
  DROP TYPE "public"."enum__committee_pages_v_blocks_image_text_link_page";
  DROP TYPE "public"."enum__committee_pages_v_blocks_image_text_image_side";
  DROP TYPE "public"."enum__committee_pages_v_blocks_image_text_tone";
  DROP TYPE "public"."enum__committee_pages_v_blocks_carousel_tone";
  DROP TYPE "public"."enum__committee_pages_v_blocks_quote_tone";
  DROP TYPE "public"."enum__committee_pages_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__committee_pages_v_version_hero_primary_cta_page";
  DROP TYPE "public"."enum__committee_pages_v_version_status";
  DROP TYPE "public"."enum__committee_pages_v_published_locale";`)
}
