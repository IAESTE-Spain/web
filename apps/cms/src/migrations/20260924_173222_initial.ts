import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_experiences_country" AS ENUM('AD', 'AE', 'AF', 'AG', 'AI', 'AL', 'AM', 'AO', 'AQ', 'AR', 'AS', 'AT', 'AU', 'AW', 'AX', 'AZ', 'BA', 'BB', 'BD', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ', 'BL', 'BM', 'BN', 'BO', 'BQ', 'BR', 'BS', 'BT', 'BV', 'BW', 'BY', 'BZ', 'CA', 'CC', 'CD', 'CF', 'CG', 'CH', 'CI', 'CK', 'CL', 'CM', 'CN', 'CO', 'CR', 'CU', 'CV', 'CW', 'CX', 'CY', 'CZ', 'DE', 'DJ', 'DK', 'DM', 'DO', 'DZ', 'EC', 'EE', 'EG', 'EH', 'ER', 'ES', 'ET', 'FI', 'FJ', 'FK', 'FM', 'FO', 'FR', 'GA', 'GB', 'GD', 'GE', 'GF', 'GG', 'GH', 'GI', 'GL', 'GM', 'GN', 'GP', 'GQ', 'GR', 'GS', 'GT', 'GU', 'GW', 'GY', 'HK', 'HM', 'HN', 'HR', 'HT', 'HU', 'ID', 'IE', 'IL', 'IM', 'IN', 'IO', 'IQ', 'IR', 'IS', 'IT', 'JE', 'JM', 'JO', 'JP', 'KE', 'KG', 'KH', 'KI', 'KM', 'KN', 'KP', 'KR', 'KW', 'KY', 'KZ', 'LA', 'LB', 'LC', 'LI', 'LK', 'LR', 'LS', 'LT', 'LU', 'LV', 'LY', 'MA', 'MC', 'MD', 'ME', 'MF', 'MG', 'MH', 'MK', 'ML', 'MM', 'MN', 'MO', 'MP', 'MQ', 'MR', 'MS', 'MT', 'MU', 'MV', 'MW', 'MX', 'MY', 'MZ', 'NA', 'NC', 'NE', 'NF', 'NG', 'NI', 'NL', 'NO', 'NP', 'NR', 'NU', 'NZ', 'OM', 'PA', 'PE', 'PF', 'PG', 'PH', 'PK', 'PL', 'PM', 'PN', 'PR', 'PS', 'PT', 'PW', 'PY', 'QA', 'RE', 'RO', 'RS', 'RU', 'RW', 'SA', 'SB', 'SC', 'SD', 'SE', 'SG', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', 'SN', 'SO', 'SR', 'SS', 'ST', 'SV', 'SX', 'SY', 'SZ', 'TC', 'TD', 'TF', 'TG', 'TH', 'TJ', 'TK', 'TL', 'TM', 'TN', 'TO', 'TR', 'TT', 'TV', 'TW', 'TZ', 'UA', 'UG', 'UM', 'US', 'UY', 'UZ', 'VA', 'VC', 'VE', 'VG', 'VI', 'VN', 'VU', 'WF', 'WS', 'XK', 'YE', 'YT', 'ZA', 'ZM', 'ZW');
  CREATE TYPE "public"."enum_experiences_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__experiences_v_version_country" AS ENUM('AD', 'AE', 'AF', 'AG', 'AI', 'AL', 'AM', 'AO', 'AQ', 'AR', 'AS', 'AT', 'AU', 'AW', 'AX', 'AZ', 'BA', 'BB', 'BD', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ', 'BL', 'BM', 'BN', 'BO', 'BQ', 'BR', 'BS', 'BT', 'BV', 'BW', 'BY', 'BZ', 'CA', 'CC', 'CD', 'CF', 'CG', 'CH', 'CI', 'CK', 'CL', 'CM', 'CN', 'CO', 'CR', 'CU', 'CV', 'CW', 'CX', 'CY', 'CZ', 'DE', 'DJ', 'DK', 'DM', 'DO', 'DZ', 'EC', 'EE', 'EG', 'EH', 'ER', 'ES', 'ET', 'FI', 'FJ', 'FK', 'FM', 'FO', 'FR', 'GA', 'GB', 'GD', 'GE', 'GF', 'GG', 'GH', 'GI', 'GL', 'GM', 'GN', 'GP', 'GQ', 'GR', 'GS', 'GT', 'GU', 'GW', 'GY', 'HK', 'HM', 'HN', 'HR', 'HT', 'HU', 'ID', 'IE', 'IL', 'IM', 'IN', 'IO', 'IQ', 'IR', 'IS', 'IT', 'JE', 'JM', 'JO', 'JP', 'KE', 'KG', 'KH', 'KI', 'KM', 'KN', 'KP', 'KR', 'KW', 'KY', 'KZ', 'LA', 'LB', 'LC', 'LI', 'LK', 'LR', 'LS', 'LT', 'LU', 'LV', 'LY', 'MA', 'MC', 'MD', 'ME', 'MF', 'MG', 'MH', 'MK', 'ML', 'MM', 'MN', 'MO', 'MP', 'MQ', 'MR', 'MS', 'MT', 'MU', 'MV', 'MW', 'MX', 'MY', 'MZ', 'NA', 'NC', 'NE', 'NF', 'NG', 'NI', 'NL', 'NO', 'NP', 'NR', 'NU', 'NZ', 'OM', 'PA', 'PE', 'PF', 'PG', 'PH', 'PK', 'PL', 'PM', 'PN', 'PR', 'PS', 'PT', 'PW', 'PY', 'QA', 'RE', 'RO', 'RS', 'RU', 'RW', 'SA', 'SB', 'SC', 'SD', 'SE', 'SG', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', 'SN', 'SO', 'SR', 'SS', 'ST', 'SV', 'SX', 'SY', 'SZ', 'TC', 'TD', 'TF', 'TG', 'TH', 'TJ', 'TK', 'TL', 'TM', 'TN', 'TO', 'TR', 'TT', 'TV', 'TW', 'TZ', 'UA', 'UG', 'UM', 'US', 'UY', 'UZ', 'VA', 'VC', 'VE', 'VG', 'VI', 'VN', 'VU', 'WF', 'WS', 'XK', 'YE', 'YT', 'ZA', 'ZM', 'ZW');
  CREATE TYPE "public"."enum__experiences_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__experiences_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_faq_category" AS ENUM('students', 'companies', 'universities', 'general');
  CREATE TYPE "public"."enum_committees_socials_platform" AS ENUM('instagram', 'linkedin', 'tiktok', 'facebook', 'x', 'youtube');
  CREATE TYPE "public"."enum_committees_region" AS ENUM('andalucia', 'aragon', 'asturias', 'baleares', 'canarias', 'cantabria', 'castilla-la-mancha', 'castilla-y-leon', 'cataluna', 'comunidad-valenciana', 'extremadura', 'galicia', 'madrid', 'murcia', 'navarra', 'pais-vasco', 'la-rioja', 'ceuta', 'melilla');
  CREATE TYPE "public"."enum_users_role" AS ENUM('administrator', 'editor');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_home_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_home_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_home_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_home_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_home_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_home_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__home_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__home_v_version_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__home_v_version_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__home_v_version_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__home_v_version_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_about_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_students_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_students_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_students_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_students_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_students_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_students_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_students_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__students_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__students_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__students_v_version_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__students_v_version_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__students_v_version_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__students_v_version_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__students_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__students_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_companies_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_companies_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_companies_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_companies_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_companies_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_companies_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_companies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__companies_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__companies_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__companies_v_version_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__companies_v_version_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__companies_v_version_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__companies_v_version_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__companies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__companies_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_universities_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_universities_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_universities_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_universities_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_universities_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_universities_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_universities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__universities_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__universities_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__universities_v_version_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__universities_v_version_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__universities_v_version_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__universities_v_version_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__universities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__universities_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_join_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_join_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_join_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_join_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_join_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_join_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum_join_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__join_v_version_hero_primary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__join_v_version_hero_primary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__join_v_version_hero_secondary_cta_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__join_v_version_hero_secondary_cta_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__join_v_version_cta_button_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__join_v_version_cta_button_page" AS ENUM('home', 'about', 'students', 'companies', 'universities', 'join', 'contact', 'experiences', 'posts', 'events', 'committees', 'faq', 'interest-form');
  CREATE TYPE "public"."enum__join_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__join_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_contact_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_legal_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__legal_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__legal_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_site_settings_socials_platform" AS ENUM('instagram', 'linkedin', 'tiktok', 'facebook', 'x', 'youtube');
  CREATE TYPE "public"."enum__site_settings_v_version_socials_platform" AS ENUM('instagram', 'linkedin', 'tiktok', 'facebook', 'x', 'youtube');
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"cover_id" integer,
  	"author" varchar DEFAULT 'IAESTE Spain',
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"excerpt" varchar,
  	"body" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_cover_id" integer,
  	"version_author" varchar DEFAULT 'IAESTE Spain',
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_body" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer
  );
  
  CREATE TABLE "experiences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"featured" boolean DEFAULT false,
  	"consent" boolean DEFAULT false,
  	"student_name" varchar,
  	"home_university" varchar,
  	"committee_id" integer,
  	"country" "enum_experiences_country",
  	"host_company" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"photo_id" integer,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_experiences_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "experiences_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"degree" varchar,
  	"city" varchar,
  	"quote" varchar,
  	"body" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "experiences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_experiences_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_featured" boolean DEFAULT false,
  	"version_consent" boolean DEFAULT false,
  	"version_student_name" varchar,
  	"version_home_university" varchar,
  	"version_committee_id" integer,
  	"version_country" "enum__experiences_v_version_country",
  	"version_host_company" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_photo_id" integer,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__experiences_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__experiences_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_experiences_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_degree" varchar,
  	"version_city" varchar,
  	"version_quote" varchar,
  	"version_body" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_experiences_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"starts_at" timestamp(3) with time zone,
  	"ends_at" timestamp(3) with time zone,
  	"location_online" boolean DEFAULT false,
  	"location_city" varchar,
  	"location_address" varchar,
  	"registration_url" varchar,
  	"committee_id" integer,
  	"cover_id" integer,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "events_locales" (
  	"title" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"excerpt" varchar,
  	"location_name" varchar,
  	"body" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_starts_at" timestamp(3) with time zone,
  	"version_ends_at" timestamp(3) with time zone,
  	"version_location_online" boolean DEFAULT false,
  	"version_location_city" varchar,
  	"version_location_address" varchar,
  	"version_registration_url" varchar,
  	"version_committee_id" integer,
  	"version_cover_id" integer,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__events_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_events_v_locales" (
  	"version_title" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_location_name" varchar,
  	"version_body" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faq" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"category" "enum_faq_category" DEFAULT 'students' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "faq_locales" (
  	"question" varchar NOT NULL,
  	"answer" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "team" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"photo_id" integer,
  	"linkedin" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "team_locales" (
  	"role" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "tags_locales" (
  	"name" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"credit" varchar,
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
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_wide_url" varchar,
  	"sizes_wide_width" numeric,
  	"sizes_wide_height" numeric,
  	"sizes_wide_mime_type" varchar,
  	"sizes_wide_filesize" numeric,
  	"sizes_wide_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "committees_universities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"short_name" varchar,
  	"website" varchar
  );
  
  CREATE TABLE "committees_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_committees_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "committees" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"active" boolean DEFAULT true,
  	"founded_year" numeric,
  	"city" varchar NOT NULL,
  	"region" "enum_committees_region" NOT NULL,
  	"location_latitude" numeric NOT NULL,
  	"location_longitude" numeric NOT NULL,
  	"email" varchar,
  	"website" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "committees_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"experiences_id" integer,
  	"events_id" integer,
  	"faq_id" integer,
  	"team_id" integer,
  	"tags_id" integer,
  	"media_id" integer,
  	"committees_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"hero_primary_cta_type" "enum_home_hero_primary_cta_type" DEFAULT 'internal',
  	"hero_primary_cta_page" "enum_home_hero_primary_cta_page",
  	"hero_primary_cta_url" varchar,
  	"hero_secondary_cta_type" "enum_home_hero_secondary_cta_type" DEFAULT 'internal',
  	"hero_secondary_cta_page" "enum_home_hero_secondary_cta_page",
  	"hero_secondary_cta_url" varchar,
  	"audiences_students_image_id" integer,
  	"audiences_companies_image_id" integer,
  	"audiences_universities_image_id" integer,
  	"cta_button_type" "enum_home_cta_button_type" DEFAULT 'internal',
  	"cta_button_page" "enum_home_cta_button_page",
  	"cta_button_url" varchar,
  	"cta_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"hero_primary_cta_label" varchar,
  	"hero_secondary_cta_label" varchar,
  	"audiences_heading" varchar,
  	"audiences_intro" varchar,
  	"audiences_students_title" varchar,
  	"audiences_students_body" varchar,
  	"audiences_students_link_label" varchar,
  	"audiences_companies_title" varchar,
  	"audiences_companies_body" varchar,
  	"audiences_companies_link_label" varchar,
  	"audiences_universities_title" varchar,
  	"audiences_universities_body" varchar,
  	"audiences_universities_link_label" varchar,
  	"about_heading" varchar,
  	"about_intro" varchar,
  	"about_link_label" varchar,
  	"experiences_heading" varchar,
  	"experiences_intro" varchar,
  	"events_heading" varchar,
  	"events_intro" varchar,
  	"network_heading" varchar,
  	"network_intro" varchar,
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"cta_button_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_home_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_hero_primary_cta_type" "enum__home_v_version_hero_primary_cta_type" DEFAULT 'internal',
  	"version_hero_primary_cta_page" "enum__home_v_version_hero_primary_cta_page",
  	"version_hero_primary_cta_url" varchar,
  	"version_hero_secondary_cta_type" "enum__home_v_version_hero_secondary_cta_type" DEFAULT 'internal',
  	"version_hero_secondary_cta_page" "enum__home_v_version_hero_secondary_cta_page",
  	"version_hero_secondary_cta_url" varchar,
  	"version_audiences_students_image_id" integer,
  	"version_audiences_companies_image_id" integer,
  	"version_audiences_universities_image_id" integer,
  	"version_cta_button_type" "enum__home_v_version_cta_button_type" DEFAULT 'internal',
  	"version_cta_button_page" "enum__home_v_version_cta_button_page",
  	"version_cta_button_url" varchar,
  	"version_cta_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__home_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_home_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_hero_primary_cta_label" varchar,
  	"version_hero_secondary_cta_label" varchar,
  	"version_audiences_heading" varchar,
  	"version_audiences_intro" varchar,
  	"version_audiences_students_title" varchar,
  	"version_audiences_students_body" varchar,
  	"version_audiences_students_link_label" varchar,
  	"version_audiences_companies_title" varchar,
  	"version_audiences_companies_body" varchar,
  	"version_audiences_companies_link_label" varchar,
  	"version_audiences_universities_title" varchar,
  	"version_audiences_universities_body" varchar,
  	"version_audiences_universities_link_label" varchar,
  	"version_about_heading" varchar,
  	"version_about_intro" varchar,
  	"version_about_link_label" varchar,
  	"version_experiences_heading" varchar,
  	"version_experiences_intro" varchar,
  	"version_events_heading" varchar,
  	"version_events_intro" varchar,
  	"version_network_heading" varchar,
  	"version_network_intro" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_body" varchar,
  	"version_cta_button_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "about_milestones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" numeric
  );
  
  CREATE TABLE "about_milestones_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about_values_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "about_values_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"who_we_are_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_about_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"who_we_are_heading" varchar,
  	"who_we_are_body" jsonb,
  	"mission_heading" varchar,
  	"mission_body" varchar,
  	"vision_heading" varchar,
  	"vision_body" varchar,
  	"values_heading" varchar,
  	"values_intro" varchar,
  	"team_heading" varchar,
  	"team_intro" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v_version_milestones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_milestones_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v_version_values_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_values_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_about_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_who_we_are_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__about_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__about_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_about_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_who_we_are_heading" varchar,
  	"version_who_we_are_body" jsonb,
  	"version_mission_heading" varchar,
  	"version_mission_body" varchar,
  	"version_vision_heading" varchar,
  	"version_vision_body" varchar,
  	"version_values_heading" varchar,
  	"version_values_intro" varchar,
  	"version_team_heading" varchar,
  	"version_team_intro" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "students_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "students_benefits_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "students_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "students_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "students_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone
  );
  
  CREATE TABLE "students_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "students" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"hero_primary_cta_type" "enum_students_hero_primary_cta_type" DEFAULT 'internal',
  	"hero_primary_cta_page" "enum_students_hero_primary_cta_page",
  	"hero_primary_cta_url" varchar,
  	"hero_secondary_cta_type" "enum_students_hero_secondary_cta_type" DEFAULT 'internal',
  	"hero_secondary_cta_page" "enum_students_hero_secondary_cta_page",
  	"hero_secondary_cta_url" varchar,
  	"cta_button_type" "enum_students_cta_button_type" DEFAULT 'internal',
  	"cta_button_page" "enum_students_cta_button_page",
  	"cta_button_url" varchar,
  	"cta_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_students_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "students_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"hero_primary_cta_label" varchar,
  	"hero_secondary_cta_label" varchar,
  	"benefits_heading" varchar,
  	"benefits_intro" varchar,
  	"process_heading" varchar,
  	"process_intro" varchar,
  	"details_heading" varchar,
  	"details_body" jsonb,
  	"faq_heading" varchar,
  	"faq_intro" varchar,
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"cta_button_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_students_v_version_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_students_v_version_benefits_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_students_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_students_v_version_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_students_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_students_v_version_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_students_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_hero_primary_cta_type" "enum__students_v_version_hero_primary_cta_type" DEFAULT 'internal',
  	"version_hero_primary_cta_page" "enum__students_v_version_hero_primary_cta_page",
  	"version_hero_primary_cta_url" varchar,
  	"version_hero_secondary_cta_type" "enum__students_v_version_hero_secondary_cta_type" DEFAULT 'internal',
  	"version_hero_secondary_cta_page" "enum__students_v_version_hero_secondary_cta_page",
  	"version_hero_secondary_cta_url" varchar,
  	"version_cta_button_type" "enum__students_v_version_cta_button_type" DEFAULT 'internal',
  	"version_cta_button_page" "enum__students_v_version_cta_button_page",
  	"version_cta_button_url" varchar,
  	"version_cta_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__students_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__students_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_students_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_hero_primary_cta_label" varchar,
  	"version_hero_secondary_cta_label" varchar,
  	"version_benefits_heading" varchar,
  	"version_benefits_intro" varchar,
  	"version_process_heading" varchar,
  	"version_process_intro" varchar,
  	"version_details_heading" varchar,
  	"version_details_body" jsonb,
  	"version_faq_heading" varchar,
  	"version_faq_intro" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_body" varchar,
  	"version_cta_button_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "companies_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "companies_benefits_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "companies_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "companies_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "companies_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone
  );
  
  CREATE TABLE "companies_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "companies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"hero_primary_cta_type" "enum_companies_hero_primary_cta_type" DEFAULT 'internal',
  	"hero_primary_cta_page" "enum_companies_hero_primary_cta_page",
  	"hero_primary_cta_url" varchar,
  	"hero_secondary_cta_type" "enum_companies_hero_secondary_cta_type" DEFAULT 'internal',
  	"hero_secondary_cta_page" "enum_companies_hero_secondary_cta_page",
  	"hero_secondary_cta_url" varchar,
  	"cta_button_type" "enum_companies_cta_button_type" DEFAULT 'internal',
  	"cta_button_page" "enum_companies_cta_button_page",
  	"cta_button_url" varchar,
  	"cta_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_companies_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "companies_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"hero_primary_cta_label" varchar,
  	"hero_secondary_cta_label" varchar,
  	"benefits_heading" varchar,
  	"benefits_intro" varchar,
  	"process_heading" varchar,
  	"process_intro" varchar,
  	"details_heading" varchar,
  	"details_body" jsonb,
  	"sponsorship_heading" varchar,
  	"sponsorship_intro" varchar,
  	"faq_heading" varchar,
  	"faq_intro" varchar,
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"cta_button_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "companies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_companies_v_version_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_companies_v_version_benefits_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_companies_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_companies_v_version_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_companies_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_companies_v_version_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_companies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_hero_primary_cta_type" "enum__companies_v_version_hero_primary_cta_type" DEFAULT 'internal',
  	"version_hero_primary_cta_page" "enum__companies_v_version_hero_primary_cta_page",
  	"version_hero_primary_cta_url" varchar,
  	"version_hero_secondary_cta_type" "enum__companies_v_version_hero_secondary_cta_type" DEFAULT 'internal',
  	"version_hero_secondary_cta_page" "enum__companies_v_version_hero_secondary_cta_page",
  	"version_hero_secondary_cta_url" varchar,
  	"version_cta_button_type" "enum__companies_v_version_cta_button_type" DEFAULT 'internal',
  	"version_cta_button_page" "enum__companies_v_version_cta_button_page",
  	"version_cta_button_url" varchar,
  	"version_cta_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__companies_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__companies_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_companies_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_hero_primary_cta_label" varchar,
  	"version_hero_secondary_cta_label" varchar,
  	"version_benefits_heading" varchar,
  	"version_benefits_intro" varchar,
  	"version_process_heading" varchar,
  	"version_process_intro" varchar,
  	"version_details_heading" varchar,
  	"version_details_body" jsonb,
  	"version_sponsorship_heading" varchar,
  	"version_sponsorship_intro" varchar,
  	"version_faq_heading" varchar,
  	"version_faq_intro" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_body" varchar,
  	"version_cta_button_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_companies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "universities_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "universities_benefits_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "universities_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "universities_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "universities_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone
  );
  
  CREATE TABLE "universities_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "universities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"hero_primary_cta_type" "enum_universities_hero_primary_cta_type" DEFAULT 'internal',
  	"hero_primary_cta_page" "enum_universities_hero_primary_cta_page",
  	"hero_primary_cta_url" varchar,
  	"hero_secondary_cta_type" "enum_universities_hero_secondary_cta_type" DEFAULT 'internal',
  	"hero_secondary_cta_page" "enum_universities_hero_secondary_cta_page",
  	"hero_secondary_cta_url" varchar,
  	"cta_button_type" "enum_universities_cta_button_type" DEFAULT 'internal',
  	"cta_button_page" "enum_universities_cta_button_page",
  	"cta_button_url" varchar,
  	"cta_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_universities_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "universities_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"hero_primary_cta_label" varchar,
  	"hero_secondary_cta_label" varchar,
  	"benefits_heading" varchar,
  	"benefits_intro" varchar,
  	"process_heading" varchar,
  	"process_intro" varchar,
  	"details_heading" varchar,
  	"details_body" jsonb,
  	"faq_heading" varchar,
  	"faq_intro" varchar,
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"cta_button_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_universities_v_version_benefits_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_universities_v_version_benefits_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_universities_v_version_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_universities_v_version_process_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_universities_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"source_url" varchar,
  	"as_of" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_universities_v_version_stats_locales" (
  	"label" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_universities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_hero_primary_cta_type" "enum__universities_v_version_hero_primary_cta_type" DEFAULT 'internal',
  	"version_hero_primary_cta_page" "enum__universities_v_version_hero_primary_cta_page",
  	"version_hero_primary_cta_url" varchar,
  	"version_hero_secondary_cta_type" "enum__universities_v_version_hero_secondary_cta_type" DEFAULT 'internal',
  	"version_hero_secondary_cta_page" "enum__universities_v_version_hero_secondary_cta_page",
  	"version_hero_secondary_cta_url" varchar,
  	"version_cta_button_type" "enum__universities_v_version_cta_button_type" DEFAULT 'internal',
  	"version_cta_button_page" "enum__universities_v_version_cta_button_page",
  	"version_cta_button_url" varchar,
  	"version_cta_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__universities_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__universities_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_universities_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_hero_primary_cta_label" varchar,
  	"version_hero_secondary_cta_label" varchar,
  	"version_benefits_heading" varchar,
  	"version_benefits_intro" varchar,
  	"version_process_heading" varchar,
  	"version_process_intro" varchar,
  	"version_details_heading" varchar,
  	"version_details_body" jsonb,
  	"version_faq_heading" varchar,
  	"version_faq_intro" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_body" varchar,
  	"version_cta_button_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "join_volunteer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "join_volunteer_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "join_start_committee_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "join_start_committee_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "join" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"hero_primary_cta_type" "enum_join_hero_primary_cta_type" DEFAULT 'internal',
  	"hero_primary_cta_page" "enum_join_hero_primary_cta_page",
  	"hero_primary_cta_url" varchar,
  	"hero_secondary_cta_type" "enum_join_hero_secondary_cta_type" DEFAULT 'internal',
  	"hero_secondary_cta_page" "enum_join_hero_secondary_cta_page",
  	"hero_secondary_cta_url" varchar,
  	"cta_button_type" "enum_join_cta_button_type" DEFAULT 'internal',
  	"cta_button_page" "enum_join_cta_button_page",
  	"cta_button_url" varchar,
  	"cta_image_id" integer,
  	"seo_image_id" integer,
  	"_status" "enum_join_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "join_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"hero_primary_cta_label" varchar,
  	"hero_secondary_cta_label" varchar,
  	"volunteer_heading" varchar,
  	"volunteer_intro" varchar,
  	"start_committee_heading" varchar,
  	"start_committee_intro" varchar,
  	"network_heading" varchar,
  	"network_intro" varchar,
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"cta_button_label" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_join_v_version_volunteer_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_join_v_version_volunteer_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_join_v_version_start_committee_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_join_v_version_start_committee_steps_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_join_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_hero_primary_cta_type" "enum__join_v_version_hero_primary_cta_type" DEFAULT 'internal',
  	"version_hero_primary_cta_page" "enum__join_v_version_hero_primary_cta_page",
  	"version_hero_primary_cta_url" varchar,
  	"version_hero_secondary_cta_type" "enum__join_v_version_hero_secondary_cta_type" DEFAULT 'internal',
  	"version_hero_secondary_cta_page" "enum__join_v_version_hero_secondary_cta_page",
  	"version_hero_secondary_cta_url" varchar,
  	"version_cta_button_type" "enum__join_v_version_cta_button_type" DEFAULT 'internal',
  	"version_cta_button_page" "enum__join_v_version_cta_button_page",
  	"version_cta_button_url" varchar,
  	"version_cta_image_id" integer,
  	"version_seo_image_id" integer,
  	"version__status" "enum__join_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__join_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_join_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_hero_primary_cta_label" varchar,
  	"version_hero_secondary_cta_label" varchar,
  	"version_volunteer_heading" varchar,
  	"version_volunteer_intro" varchar,
  	"version_start_committee_heading" varchar,
  	"version_start_committee_intro" varchar,
  	"version_network_heading" varchar,
  	"version_network_intro" varchar,
  	"version_cta_heading" varchar,
  	"version_cta_body" varchar,
  	"version_cta_button_label" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "contact_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar
  );
  
  CREATE TABLE "contact_channels_locales" (
  	"label" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"office_name" varchar,
  	"office_address" varchar,
  	"office_latitude" numeric,
  	"office_longitude" numeric,
  	"seo_image_id" integer,
  	"_status" "enum_contact_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_locales" (
  	"hero_eyebrow" varchar,
  	"hero_heading" varchar,
  	"hero_subheading" varchar,
  	"form_heading" varchar,
  	"form_intro" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_contact_v_version_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contact_v_version_channels_locales" (
  	"label" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_contact_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_office_name" varchar,
  	"version_office_address" varchar,
  	"version_office_latitude" numeric,
  	"version_office_longitude" numeric,
  	"version_seo_image_id" integer,
  	"version__status" "enum__contact_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__contact_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_contact_v_locales" (
  	"version_hero_eyebrow" varchar,
  	"version_hero_heading" varchar,
  	"version_hero_subheading" varchar,
  	"version_form_heading" varchar,
  	"version_form_intro" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "legal" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"privacy_updated_on" timestamp(3) with time zone,
  	"legal_notice_updated_on" timestamp(3) with time zone,
  	"seo_image_id" integer,
  	"_status" "enum_legal_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "legal_locales" (
  	"privacy_title" varchar,
  	"privacy_body" jsonb,
  	"legal_notice_title" varchar,
  	"legal_notice_body" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_legal_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_privacy_updated_on" timestamp(3) with time zone,
  	"version_legal_notice_updated_on" timestamp(3) with time zone,
  	"version_seo_image_id" integer,
  	"version__status" "enum__legal_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__legal_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_legal_v_locales" (
  	"version_privacy_title" varchar,
  	"version_privacy_body" jsonb,
  	"version_legal_notice_title" varchar,
  	"version_legal_notice_body" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"emails_general" varchar NOT NULL,
  	"emails_companies" varchar,
  	"emails_students" varchar,
  	"emails_universities" varchar,
  	"application_url" varchar,
  	"footer_legal_name" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"footer_about" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__site_settings_v_version_socials_platform" NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_emails_general" varchar NOT NULL,
  	"version_emails_companies" varchar,
  	"version_emails_students" varchar,
  	"version_emails_universities" varchar,
  	"version_application_url" varchar,
  	"version_footer_legal_name" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_locales" (
  	"version_footer_about" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experiences" ADD CONSTRAINT "experiences_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experiences" ADD CONSTRAINT "experiences_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experiences" ADD CONSTRAINT "experiences_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experiences_locales" ADD CONSTRAINT "experiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experiences_rels" ADD CONSTRAINT "experiences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experiences_rels" ADD CONSTRAINT "experiences_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experiences_v" ADD CONSTRAINT "_experiences_v_parent_id_experiences_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experiences"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experiences_v" ADD CONSTRAINT "_experiences_v_version_committee_id_committees_id_fk" FOREIGN KEY ("version_committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experiences_v" ADD CONSTRAINT "_experiences_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experiences_v" ADD CONSTRAINT "_experiences_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experiences_v_locales" ADD CONSTRAINT "_experiences_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_experiences_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experiences_v_rels" ADD CONSTRAINT "_experiences_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_experiences_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experiences_v_rels" ADD CONSTRAINT "_experiences_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_committee_id_committees_id_fk" FOREIGN KEY ("committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_committee_id_committees_id_fk" FOREIGN KEY ("version_committee_id") REFERENCES "public"."committees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faq_locales" ADD CONSTRAINT "faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team" ADD CONSTRAINT "team_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_locales" ADD CONSTRAINT "team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_locales" ADD CONSTRAINT "tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committees_universities" ADD CONSTRAINT "committees_universities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committees_socials" ADD CONSTRAINT "committees_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committees_locales" ADD CONSTRAINT "committees_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experiences_fk" FOREIGN KEY ("experiences_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faq_fk" FOREIGN KEY ("faq_id") REFERENCES "public"."faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_committees_fk" FOREIGN KEY ("committees_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_stats" ADD CONSTRAINT "home_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_stats_locales" ADD CONSTRAINT "home_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_audiences_students_image_id_media_id_fk" FOREIGN KEY ("audiences_students_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_audiences_companies_image_id_media_id_fk" FOREIGN KEY ("audiences_companies_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_audiences_universities_image_id_media_id_fk" FOREIGN KEY ("audiences_universities_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_locales" ADD CONSTRAINT "home_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_stats" ADD CONSTRAINT "_home_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_stats_locales" ADD CONSTRAINT "_home_v_version_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_version_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_audiences_students_image_id_media_id_fk" FOREIGN KEY ("version_audiences_students_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_audiences_companies_image_id_media_id_fk" FOREIGN KEY ("version_audiences_companies_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_audiences_universities_image_id_media_id_fk" FOREIGN KEY ("version_audiences_universities_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_cta_image_id_media_id_fk" FOREIGN KEY ("version_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_locales" ADD CONSTRAINT "_home_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_milestones" ADD CONSTRAINT "about_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_milestones_locales" ADD CONSTRAINT "about_milestones_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_milestones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats" ADD CONSTRAINT "about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats_locales" ADD CONSTRAINT "about_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_values_items" ADD CONSTRAINT "about_values_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_values_items_locales" ADD CONSTRAINT "about_values_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_values_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_who_we_are_image_id_media_id_fk" FOREIGN KEY ("who_we_are_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_locales" ADD CONSTRAINT "about_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_milestones" ADD CONSTRAINT "_about_v_version_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_milestones_locales" ADD CONSTRAINT "_about_v_version_milestones_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v_version_milestones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_stats" ADD CONSTRAINT "_about_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_stats_locales" ADD CONSTRAINT "_about_v_version_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v_version_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_values_items" ADD CONSTRAINT "_about_v_version_values_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_values_items_locales" ADD CONSTRAINT "_about_v_version_values_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v_version_values_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_who_we_are_image_id_media_id_fk" FOREIGN KEY ("version_who_we_are_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_locales" ADD CONSTRAINT "_about_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_benefits_items" ADD CONSTRAINT "students_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_benefits_items_locales" ADD CONSTRAINT "students_benefits_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_benefits_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_process_steps" ADD CONSTRAINT "students_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_process_steps_locales" ADD CONSTRAINT "students_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_stats" ADD CONSTRAINT "students_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students_stats_locales" ADD CONSTRAINT "students_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "students" ADD CONSTRAINT "students_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students" ADD CONSTRAINT "students_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students" ADD CONSTRAINT "students_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "students_locales" ADD CONSTRAINT "students_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."students"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v_version_benefits_items" ADD CONSTRAINT "_students_v_version_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v_version_benefits_items_locales" ADD CONSTRAINT "_students_v_version_benefits_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v_version_benefits_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v_version_process_steps" ADD CONSTRAINT "_students_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v_version_process_steps_locales" ADD CONSTRAINT "_students_v_version_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v_version_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v_version_stats" ADD CONSTRAINT "_students_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v_version_stats_locales" ADD CONSTRAINT "_students_v_version_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v_version_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_students_v" ADD CONSTRAINT "_students_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_students_v" ADD CONSTRAINT "_students_v_version_cta_image_id_media_id_fk" FOREIGN KEY ("version_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_students_v" ADD CONSTRAINT "_students_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_students_v_locales" ADD CONSTRAINT "_students_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_students_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_benefits_items" ADD CONSTRAINT "companies_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_benefits_items_locales" ADD CONSTRAINT "companies_benefits_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies_benefits_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_process_steps" ADD CONSTRAINT "companies_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_process_steps_locales" ADD CONSTRAINT "companies_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_stats" ADD CONSTRAINT "companies_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_stats_locales" ADD CONSTRAINT "companies_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies" ADD CONSTRAINT "companies_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "companies" ADD CONSTRAINT "companies_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "companies" ADD CONSTRAINT "companies_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "companies_locales" ADD CONSTRAINT "companies_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_rels" ADD CONSTRAINT "companies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "companies_rels" ADD CONSTRAINT "companies_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_version_benefits_items" ADD CONSTRAINT "_companies_v_version_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_version_benefits_items_locales" ADD CONSTRAINT "_companies_v_version_benefits_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v_version_benefits_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_version_process_steps" ADD CONSTRAINT "_companies_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_version_process_steps_locales" ADD CONSTRAINT "_companies_v_version_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v_version_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_version_stats" ADD CONSTRAINT "_companies_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_version_stats_locales" ADD CONSTRAINT "_companies_v_version_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v_version_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v" ADD CONSTRAINT "_companies_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_companies_v" ADD CONSTRAINT "_companies_v_version_cta_image_id_media_id_fk" FOREIGN KEY ("version_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_companies_v" ADD CONSTRAINT "_companies_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_companies_v_locales" ADD CONSTRAINT "_companies_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_companies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_rels" ADD CONSTRAINT "_companies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_companies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_companies_v_rels" ADD CONSTRAINT "_companies_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities_benefits_items" ADD CONSTRAINT "universities_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities_benefits_items_locales" ADD CONSTRAINT "universities_benefits_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities_benefits_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities_process_steps" ADD CONSTRAINT "universities_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities_process_steps_locales" ADD CONSTRAINT "universities_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities_stats" ADD CONSTRAINT "universities_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities_stats_locales" ADD CONSTRAINT "universities_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "universities" ADD CONSTRAINT "universities_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "universities" ADD CONSTRAINT "universities_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "universities" ADD CONSTRAINT "universities_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "universities_locales" ADD CONSTRAINT "universities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."universities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v_version_benefits_items" ADD CONSTRAINT "_universities_v_version_benefits_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v_version_benefits_items_locales" ADD CONSTRAINT "_universities_v_version_benefits_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v_version_benefits_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v_version_process_steps" ADD CONSTRAINT "_universities_v_version_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v_version_process_steps_locales" ADD CONSTRAINT "_universities_v_version_process_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v_version_process_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v_version_stats" ADD CONSTRAINT "_universities_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v_version_stats_locales" ADD CONSTRAINT "_universities_v_version_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v_version_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_universities_v" ADD CONSTRAINT "_universities_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_universities_v" ADD CONSTRAINT "_universities_v_version_cta_image_id_media_id_fk" FOREIGN KEY ("version_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_universities_v" ADD CONSTRAINT "_universities_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_universities_v_locales" ADD CONSTRAINT "_universities_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_universities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "join_volunteer_items" ADD CONSTRAINT "join_volunteer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "join_volunteer_items_locales" ADD CONSTRAINT "join_volunteer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."join_volunteer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "join_start_committee_steps" ADD CONSTRAINT "join_start_committee_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "join_start_committee_steps_locales" ADD CONSTRAINT "join_start_committee_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."join_start_committee_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "join" ADD CONSTRAINT "join_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "join" ADD CONSTRAINT "join_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "join" ADD CONSTRAINT "join_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "join_locales" ADD CONSTRAINT "join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_join_v_version_volunteer_items" ADD CONSTRAINT "_join_v_version_volunteer_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_join_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_join_v_version_volunteer_items_locales" ADD CONSTRAINT "_join_v_version_volunteer_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_join_v_version_volunteer_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_join_v_version_start_committee_steps" ADD CONSTRAINT "_join_v_version_start_committee_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_join_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_join_v_version_start_committee_steps_locales" ADD CONSTRAINT "_join_v_version_start_committee_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_join_v_version_start_committee_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_join_v" ADD CONSTRAINT "_join_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_join_v" ADD CONSTRAINT "_join_v_version_cta_image_id_media_id_fk" FOREIGN KEY ("version_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_join_v" ADD CONSTRAINT "_join_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_join_v_locales" ADD CONSTRAINT "_join_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_join_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_channels" ADD CONSTRAINT "contact_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_channels_locales" ADD CONSTRAINT "contact_channels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_channels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact" ADD CONSTRAINT "contact_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_locales" ADD CONSTRAINT "contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v_version_channels" ADD CONSTRAINT "_contact_v_version_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v_version_channels_locales" ADD CONSTRAINT "_contact_v_version_channels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_v_version_channels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v" ADD CONSTRAINT "_contact_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_v_locales" ADD CONSTRAINT "_contact_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal" ADD CONSTRAINT "legal_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_locales" ADD CONSTRAINT "legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_legal_v" ADD CONSTRAINT "_legal_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_legal_v_locales" ADD CONSTRAINT "_legal_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_legal_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_socials" ADD CONSTRAINT "site_settings_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_socials" ADD CONSTRAINT "_site_settings_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v_locales" ADD CONSTRAINT "_site_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_cover_idx" ON "posts" USING btree ("cover_id");
  CREATE INDEX "posts_seo_seo_image_idx" ON "posts" USING btree ("seo_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts_deleted_at_idx" ON "posts" USING btree ("deleted_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_tags_id_idx" ON "posts_rels" USING btree ("tags_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_version_cover_idx" ON "_posts_v" USING btree ("version_cover_id");
  CREATE INDEX "_posts_v_version_seo_version_seo_image_idx" ON "_posts_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version_deleted_at_idx" ON "_posts_v" USING btree ("version_deleted_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_tags_id_idx" ON "_posts_v_rels" USING btree ("tags_id");
  CREATE INDEX "experiences_published_at_idx" ON "experiences" USING btree ("published_at");
  CREATE INDEX "experiences_committee_idx" ON "experiences" USING btree ("committee_id");
  CREATE INDEX "experiences_photo_idx" ON "experiences" USING btree ("photo_id");
  CREATE INDEX "experiences_seo_seo_image_idx" ON "experiences" USING btree ("seo_image_id");
  CREATE INDEX "experiences_updated_at_idx" ON "experiences" USING btree ("updated_at");
  CREATE INDEX "experiences_created_at_idx" ON "experiences" USING btree ("created_at");
  CREATE INDEX "experiences_deleted_at_idx" ON "experiences" USING btree ("deleted_at");
  CREATE INDEX "experiences__status_idx" ON "experiences" USING btree ("_status");
  CREATE UNIQUE INDEX "experiences_slug_idx" ON "experiences_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "experiences_locales_locale_parent_id_unique" ON "experiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "experiences_rels_order_idx" ON "experiences_rels" USING btree ("order");
  CREATE INDEX "experiences_rels_parent_idx" ON "experiences_rels" USING btree ("parent_id");
  CREATE INDEX "experiences_rels_path_idx" ON "experiences_rels" USING btree ("path");
  CREATE INDEX "experiences_rels_media_id_idx" ON "experiences_rels" USING btree ("media_id");
  CREATE INDEX "_experiences_v_parent_idx" ON "_experiences_v" USING btree ("parent_id");
  CREATE INDEX "_experiences_v_version_version_published_at_idx" ON "_experiences_v" USING btree ("version_published_at");
  CREATE INDEX "_experiences_v_version_version_committee_idx" ON "_experiences_v" USING btree ("version_committee_id");
  CREATE INDEX "_experiences_v_version_version_photo_idx" ON "_experiences_v" USING btree ("version_photo_id");
  CREATE INDEX "_experiences_v_version_seo_version_seo_image_idx" ON "_experiences_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_experiences_v_version_version_updated_at_idx" ON "_experiences_v" USING btree ("version_updated_at");
  CREATE INDEX "_experiences_v_version_version_created_at_idx" ON "_experiences_v" USING btree ("version_created_at");
  CREATE INDEX "_experiences_v_version_version_deleted_at_idx" ON "_experiences_v" USING btree ("version_deleted_at");
  CREATE INDEX "_experiences_v_version_version__status_idx" ON "_experiences_v" USING btree ("version__status");
  CREATE INDEX "_experiences_v_created_at_idx" ON "_experiences_v" USING btree ("created_at");
  CREATE INDEX "_experiences_v_updated_at_idx" ON "_experiences_v" USING btree ("updated_at");
  CREATE INDEX "_experiences_v_snapshot_idx" ON "_experiences_v" USING btree ("snapshot");
  CREATE INDEX "_experiences_v_published_locale_idx" ON "_experiences_v" USING btree ("published_locale");
  CREATE INDEX "_experiences_v_latest_idx" ON "_experiences_v" USING btree ("latest");
  CREATE INDEX "_experiences_v_autosave_idx" ON "_experiences_v" USING btree ("autosave");
  CREATE INDEX "_experiences_v_version_version_slug_idx" ON "_experiences_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_experiences_v_locales_locale_parent_id_unique" ON "_experiences_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_experiences_v_rels_order_idx" ON "_experiences_v_rels" USING btree ("order");
  CREATE INDEX "_experiences_v_rels_parent_idx" ON "_experiences_v_rels" USING btree ("parent_id");
  CREATE INDEX "_experiences_v_rels_path_idx" ON "_experiences_v_rels" USING btree ("path");
  CREATE INDEX "_experiences_v_rels_media_id_idx" ON "_experiences_v_rels" USING btree ("media_id");
  CREATE INDEX "events_starts_at_idx" ON "events" USING btree ("starts_at");
  CREATE INDEX "events_committee_idx" ON "events" USING btree ("committee_id");
  CREATE INDEX "events_cover_idx" ON "events" USING btree ("cover_id");
  CREATE INDEX "events_seo_seo_image_idx" ON "events" USING btree ("seo_image_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events_deleted_at_idx" ON "events" USING btree ("deleted_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "events_locales_locale_parent_id_unique" ON "events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_starts_at_idx" ON "_events_v" USING btree ("version_starts_at");
  CREATE INDEX "_events_v_version_version_committee_idx" ON "_events_v" USING btree ("version_committee_id");
  CREATE INDEX "_events_v_version_version_cover_idx" ON "_events_v" USING btree ("version_cover_id");
  CREATE INDEX "_events_v_version_seo_version_seo_image_idx" ON "_events_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version_deleted_at_idx" ON "_events_v" USING btree ("version_deleted_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_snapshot_idx" ON "_events_v" USING btree ("snapshot");
  CREATE INDEX "_events_v_published_locale_idx" ON "_events_v" USING btree ("published_locale");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "_events_v_autosave_idx" ON "_events_v" USING btree ("autosave");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_events_v_locales_locale_parent_id_unique" ON "_events_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "faq__order_idx" ON "faq" USING btree ("_order");
  CREATE INDEX "faq_category_idx" ON "faq" USING btree ("category");
  CREATE INDEX "faq_updated_at_idx" ON "faq" USING btree ("updated_at");
  CREATE INDEX "faq_created_at_idx" ON "faq" USING btree ("created_at");
  CREATE INDEX "faq_deleted_at_idx" ON "faq" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "faq_locales_locale_parent_id_unique" ON "faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team__order_idx" ON "team" USING btree ("_order");
  CREATE INDEX "team_photo_idx" ON "team" USING btree ("photo_id");
  CREATE INDEX "team_updated_at_idx" ON "team" USING btree ("updated_at");
  CREATE INDEX "team_created_at_idx" ON "team" USING btree ("created_at");
  CREATE INDEX "team_deleted_at_idx" ON "team" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "team_locales_locale_parent_id_unique" ON "team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "tags_deleted_at_idx" ON "tags" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "tags_locales_locale_parent_id_unique" ON "tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE INDEX "media_deleted_at_idx" ON "media" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_wide_sizes_wide_filename_idx" ON "media" USING btree ("sizes_wide_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committees_universities_order_idx" ON "committees_universities" USING btree ("_order");
  CREATE INDEX "committees_universities_parent_id_idx" ON "committees_universities" USING btree ("_parent_id");
  CREATE INDEX "committees_socials_order_idx" ON "committees_socials" USING btree ("_order");
  CREATE INDEX "committees_socials_parent_id_idx" ON "committees_socials" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committees_slug_idx" ON "committees" USING btree ("slug");
  CREATE INDEX "committees_city_idx" ON "committees" USING btree ("city");
  CREATE INDEX "committees_updated_at_idx" ON "committees" USING btree ("updated_at");
  CREATE INDEX "committees_created_at_idx" ON "committees" USING btree ("created_at");
  CREATE INDEX "committees_deleted_at_idx" ON "committees" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "committees_locales_locale_parent_id_unique" ON "committees_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_experiences_id_idx" ON "payload_locked_documents_rels" USING btree ("experiences_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_faq_id_idx" ON "payload_locked_documents_rels" USING btree ("faq_id");
  CREATE INDEX "payload_locked_documents_rels_team_id_idx" ON "payload_locked_documents_rels" USING btree ("team_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_committees_id_idx" ON "payload_locked_documents_rels" USING btree ("committees_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_stats_order_idx" ON "home_stats" USING btree ("_order");
  CREATE INDEX "home_stats_parent_id_idx" ON "home_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_stats_locales_locale_parent_id_unique" ON "home_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_hero_hero_image_idx" ON "home" USING btree ("hero_image_id");
  CREATE INDEX "home_audiences_students_audiences_students_image_idx" ON "home" USING btree ("audiences_students_image_id");
  CREATE INDEX "home_audiences_companies_audiences_companies_image_idx" ON "home" USING btree ("audiences_companies_image_id");
  CREATE INDEX "home_audiences_universities_audiences_universities_image_idx" ON "home" USING btree ("audiences_universities_image_id");
  CREATE INDEX "home_cta_cta_image_idx" ON "home" USING btree ("cta_image_id");
  CREATE INDEX "home_seo_seo_image_idx" ON "home" USING btree ("seo_image_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE UNIQUE INDEX "home_locales_locale_parent_id_unique" ON "home_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_home_v_version_stats_order_idx" ON "_home_v_version_stats" USING btree ("_order");
  CREATE INDEX "_home_v_version_stats_parent_id_idx" ON "_home_v_version_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_home_v_version_stats_locales_locale_parent_id_unique" ON "_home_v_version_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_home_v_version_hero_version_hero_image_idx" ON "_home_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_home_v_version_audiences_students_version_audiences_stu_idx" ON "_home_v" USING btree ("version_audiences_students_image_id");
  CREATE INDEX "_home_v_version_audiences_companies_version_audiences_co_idx" ON "_home_v" USING btree ("version_audiences_companies_image_id");
  CREATE INDEX "_home_v_version_audiences_universities_version_audiences_idx" ON "_home_v" USING btree ("version_audiences_universities_image_id");
  CREATE INDEX "_home_v_version_cta_version_cta_image_idx" ON "_home_v" USING btree ("version_cta_image_id");
  CREATE INDEX "_home_v_version_seo_version_seo_image_idx" ON "_home_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_snapshot_idx" ON "_home_v" USING btree ("snapshot");
  CREATE INDEX "_home_v_published_locale_idx" ON "_home_v" USING btree ("published_locale");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_home_v_autosave_idx" ON "_home_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_home_v_locales_locale_parent_id_unique" ON "_home_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_milestones_order_idx" ON "about_milestones" USING btree ("_order");
  CREATE INDEX "about_milestones_parent_id_idx" ON "about_milestones" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_milestones_locales_locale_parent_id_unique" ON "about_milestones_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_stats_order_idx" ON "about_stats" USING btree ("_order");
  CREATE INDEX "about_stats_parent_id_idx" ON "about_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_stats_locales_locale_parent_id_unique" ON "about_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_values_items_order_idx" ON "about_values_items" USING btree ("_order");
  CREATE INDEX "about_values_items_parent_id_idx" ON "about_values_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "about_values_items_locales_locale_parent_id_unique" ON "about_values_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_hero_hero_image_idx" ON "about" USING btree ("hero_image_id");
  CREATE INDEX "about_who_we_are_who_we_are_image_idx" ON "about" USING btree ("who_we_are_image_id");
  CREATE INDEX "about_seo_seo_image_idx" ON "about" USING btree ("seo_image_id");
  CREATE INDEX "about__status_idx" ON "about" USING btree ("_status");
  CREATE UNIQUE INDEX "about_locales_locale_parent_id_unique" ON "about_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_v_version_milestones_order_idx" ON "_about_v_version_milestones" USING btree ("_order");
  CREATE INDEX "_about_v_version_milestones_parent_id_idx" ON "_about_v_version_milestones" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_v_version_milestones_locales_locale_parent_id_unique" ON "_about_v_version_milestones_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_v_version_stats_order_idx" ON "_about_v_version_stats" USING btree ("_order");
  CREATE INDEX "_about_v_version_stats_parent_id_idx" ON "_about_v_version_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_v_version_stats_locales_locale_parent_id_unique" ON "_about_v_version_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_v_version_values_items_order_idx" ON "_about_v_version_values_items" USING btree ("_order");
  CREATE INDEX "_about_v_version_values_items_parent_id_idx" ON "_about_v_version_values_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_about_v_version_values_items_locales_locale_parent_id_uniqu" ON "_about_v_version_values_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_about_v_version_hero_version_hero_image_idx" ON "_about_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_about_v_version_who_we_are_version_who_we_are_image_idx" ON "_about_v" USING btree ("version_who_we_are_image_id");
  CREATE INDEX "_about_v_version_seo_version_seo_image_idx" ON "_about_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_about_v_version_version__status_idx" ON "_about_v" USING btree ("version__status");
  CREATE INDEX "_about_v_created_at_idx" ON "_about_v" USING btree ("created_at");
  CREATE INDEX "_about_v_updated_at_idx" ON "_about_v" USING btree ("updated_at");
  CREATE INDEX "_about_v_snapshot_idx" ON "_about_v" USING btree ("snapshot");
  CREATE INDEX "_about_v_published_locale_idx" ON "_about_v" USING btree ("published_locale");
  CREATE INDEX "_about_v_latest_idx" ON "_about_v" USING btree ("latest");
  CREATE INDEX "_about_v_autosave_idx" ON "_about_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_about_v_locales_locale_parent_id_unique" ON "_about_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "students_benefits_items_order_idx" ON "students_benefits_items" USING btree ("_order");
  CREATE INDEX "students_benefits_items_parent_id_idx" ON "students_benefits_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "students_benefits_items_locales_locale_parent_id_unique" ON "students_benefits_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "students_process_steps_order_idx" ON "students_process_steps" USING btree ("_order");
  CREATE INDEX "students_process_steps_parent_id_idx" ON "students_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "students_process_steps_locales_locale_parent_id_unique" ON "students_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "students_stats_order_idx" ON "students_stats" USING btree ("_order");
  CREATE INDEX "students_stats_parent_id_idx" ON "students_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "students_stats_locales_locale_parent_id_unique" ON "students_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "students_hero_hero_image_idx" ON "students" USING btree ("hero_image_id");
  CREATE INDEX "students_cta_cta_image_idx" ON "students" USING btree ("cta_image_id");
  CREATE INDEX "students_seo_seo_image_idx" ON "students" USING btree ("seo_image_id");
  CREATE INDEX "students__status_idx" ON "students" USING btree ("_status");
  CREATE UNIQUE INDEX "students_locales_locale_parent_id_unique" ON "students_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_students_v_version_benefits_items_order_idx" ON "_students_v_version_benefits_items" USING btree ("_order");
  CREATE INDEX "_students_v_version_benefits_items_parent_id_idx" ON "_students_v_version_benefits_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_students_v_version_benefits_items_locales_locale_parent_id_" ON "_students_v_version_benefits_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_students_v_version_process_steps_order_idx" ON "_students_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_students_v_version_process_steps_parent_id_idx" ON "_students_v_version_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_students_v_version_process_steps_locales_locale_parent_id_u" ON "_students_v_version_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_students_v_version_stats_order_idx" ON "_students_v_version_stats" USING btree ("_order");
  CREATE INDEX "_students_v_version_stats_parent_id_idx" ON "_students_v_version_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_students_v_version_stats_locales_locale_parent_id_unique" ON "_students_v_version_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_students_v_version_hero_version_hero_image_idx" ON "_students_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_students_v_version_cta_version_cta_image_idx" ON "_students_v" USING btree ("version_cta_image_id");
  CREATE INDEX "_students_v_version_seo_version_seo_image_idx" ON "_students_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_students_v_version_version__status_idx" ON "_students_v" USING btree ("version__status");
  CREATE INDEX "_students_v_created_at_idx" ON "_students_v" USING btree ("created_at");
  CREATE INDEX "_students_v_updated_at_idx" ON "_students_v" USING btree ("updated_at");
  CREATE INDEX "_students_v_snapshot_idx" ON "_students_v" USING btree ("snapshot");
  CREATE INDEX "_students_v_published_locale_idx" ON "_students_v" USING btree ("published_locale");
  CREATE INDEX "_students_v_latest_idx" ON "_students_v" USING btree ("latest");
  CREATE INDEX "_students_v_autosave_idx" ON "_students_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_students_v_locales_locale_parent_id_unique" ON "_students_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "companies_benefits_items_order_idx" ON "companies_benefits_items" USING btree ("_order");
  CREATE INDEX "companies_benefits_items_parent_id_idx" ON "companies_benefits_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "companies_benefits_items_locales_locale_parent_id_unique" ON "companies_benefits_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "companies_process_steps_order_idx" ON "companies_process_steps" USING btree ("_order");
  CREATE INDEX "companies_process_steps_parent_id_idx" ON "companies_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "companies_process_steps_locales_locale_parent_id_unique" ON "companies_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "companies_stats_order_idx" ON "companies_stats" USING btree ("_order");
  CREATE INDEX "companies_stats_parent_id_idx" ON "companies_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "companies_stats_locales_locale_parent_id_unique" ON "companies_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "companies_hero_hero_image_idx" ON "companies" USING btree ("hero_image_id");
  CREATE INDEX "companies_cta_cta_image_idx" ON "companies" USING btree ("cta_image_id");
  CREATE INDEX "companies_seo_seo_image_idx" ON "companies" USING btree ("seo_image_id");
  CREATE INDEX "companies__status_idx" ON "companies" USING btree ("_status");
  CREATE UNIQUE INDEX "companies_locales_locale_parent_id_unique" ON "companies_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "companies_rels_order_idx" ON "companies_rels" USING btree ("order");
  CREATE INDEX "companies_rels_parent_idx" ON "companies_rels" USING btree ("parent_id");
  CREATE INDEX "companies_rels_path_idx" ON "companies_rels" USING btree ("path");
  CREATE INDEX "companies_rels_media_id_idx" ON "companies_rels" USING btree ("media_id");
  CREATE INDEX "_companies_v_version_benefits_items_order_idx" ON "_companies_v_version_benefits_items" USING btree ("_order");
  CREATE INDEX "_companies_v_version_benefits_items_parent_id_idx" ON "_companies_v_version_benefits_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_companies_v_version_benefits_items_locales_locale_parent_id" ON "_companies_v_version_benefits_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_companies_v_version_process_steps_order_idx" ON "_companies_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_companies_v_version_process_steps_parent_id_idx" ON "_companies_v_version_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_companies_v_version_process_steps_locales_locale_parent_id_" ON "_companies_v_version_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_companies_v_version_stats_order_idx" ON "_companies_v_version_stats" USING btree ("_order");
  CREATE INDEX "_companies_v_version_stats_parent_id_idx" ON "_companies_v_version_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_companies_v_version_stats_locales_locale_parent_id_unique" ON "_companies_v_version_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_companies_v_version_hero_version_hero_image_idx" ON "_companies_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_companies_v_version_cta_version_cta_image_idx" ON "_companies_v" USING btree ("version_cta_image_id");
  CREATE INDEX "_companies_v_version_seo_version_seo_image_idx" ON "_companies_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_companies_v_version_version__status_idx" ON "_companies_v" USING btree ("version__status");
  CREATE INDEX "_companies_v_created_at_idx" ON "_companies_v" USING btree ("created_at");
  CREATE INDEX "_companies_v_updated_at_idx" ON "_companies_v" USING btree ("updated_at");
  CREATE INDEX "_companies_v_snapshot_idx" ON "_companies_v" USING btree ("snapshot");
  CREATE INDEX "_companies_v_published_locale_idx" ON "_companies_v" USING btree ("published_locale");
  CREATE INDEX "_companies_v_latest_idx" ON "_companies_v" USING btree ("latest");
  CREATE INDEX "_companies_v_autosave_idx" ON "_companies_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_companies_v_locales_locale_parent_id_unique" ON "_companies_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_companies_v_rels_order_idx" ON "_companies_v_rels" USING btree ("order");
  CREATE INDEX "_companies_v_rels_parent_idx" ON "_companies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_companies_v_rels_path_idx" ON "_companies_v_rels" USING btree ("path");
  CREATE INDEX "_companies_v_rels_media_id_idx" ON "_companies_v_rels" USING btree ("media_id");
  CREATE INDEX "universities_benefits_items_order_idx" ON "universities_benefits_items" USING btree ("_order");
  CREATE INDEX "universities_benefits_items_parent_id_idx" ON "universities_benefits_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "universities_benefits_items_locales_locale_parent_id_unique" ON "universities_benefits_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "universities_process_steps_order_idx" ON "universities_process_steps" USING btree ("_order");
  CREATE INDEX "universities_process_steps_parent_id_idx" ON "universities_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "universities_process_steps_locales_locale_parent_id_unique" ON "universities_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "universities_stats_order_idx" ON "universities_stats" USING btree ("_order");
  CREATE INDEX "universities_stats_parent_id_idx" ON "universities_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "universities_stats_locales_locale_parent_id_unique" ON "universities_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "universities_hero_hero_image_idx" ON "universities" USING btree ("hero_image_id");
  CREATE INDEX "universities_cta_cta_image_idx" ON "universities" USING btree ("cta_image_id");
  CREATE INDEX "universities_seo_seo_image_idx" ON "universities" USING btree ("seo_image_id");
  CREATE INDEX "universities__status_idx" ON "universities" USING btree ("_status");
  CREATE UNIQUE INDEX "universities_locales_locale_parent_id_unique" ON "universities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_universities_v_version_benefits_items_order_idx" ON "_universities_v_version_benefits_items" USING btree ("_order");
  CREATE INDEX "_universities_v_version_benefits_items_parent_id_idx" ON "_universities_v_version_benefits_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_universities_v_version_benefits_items_locales_locale_parent" ON "_universities_v_version_benefits_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_universities_v_version_process_steps_order_idx" ON "_universities_v_version_process_steps" USING btree ("_order");
  CREATE INDEX "_universities_v_version_process_steps_parent_id_idx" ON "_universities_v_version_process_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_universities_v_version_process_steps_locales_locale_parent_" ON "_universities_v_version_process_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_universities_v_version_stats_order_idx" ON "_universities_v_version_stats" USING btree ("_order");
  CREATE INDEX "_universities_v_version_stats_parent_id_idx" ON "_universities_v_version_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_universities_v_version_stats_locales_locale_parent_id_uniqu" ON "_universities_v_version_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_universities_v_version_hero_version_hero_image_idx" ON "_universities_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_universities_v_version_cta_version_cta_image_idx" ON "_universities_v" USING btree ("version_cta_image_id");
  CREATE INDEX "_universities_v_version_seo_version_seo_image_idx" ON "_universities_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_universities_v_version_version__status_idx" ON "_universities_v" USING btree ("version__status");
  CREATE INDEX "_universities_v_created_at_idx" ON "_universities_v" USING btree ("created_at");
  CREATE INDEX "_universities_v_updated_at_idx" ON "_universities_v" USING btree ("updated_at");
  CREATE INDEX "_universities_v_snapshot_idx" ON "_universities_v" USING btree ("snapshot");
  CREATE INDEX "_universities_v_published_locale_idx" ON "_universities_v" USING btree ("published_locale");
  CREATE INDEX "_universities_v_latest_idx" ON "_universities_v" USING btree ("latest");
  CREATE INDEX "_universities_v_autosave_idx" ON "_universities_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_universities_v_locales_locale_parent_id_unique" ON "_universities_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "join_volunteer_items_order_idx" ON "join_volunteer_items" USING btree ("_order");
  CREATE INDEX "join_volunteer_items_parent_id_idx" ON "join_volunteer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "join_volunteer_items_locales_locale_parent_id_unique" ON "join_volunteer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "join_start_committee_steps_order_idx" ON "join_start_committee_steps" USING btree ("_order");
  CREATE INDEX "join_start_committee_steps_parent_id_idx" ON "join_start_committee_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "join_start_committee_steps_locales_locale_parent_id_unique" ON "join_start_committee_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "join_hero_hero_image_idx" ON "join" USING btree ("hero_image_id");
  CREATE INDEX "join_cta_cta_image_idx" ON "join" USING btree ("cta_image_id");
  CREATE INDEX "join_seo_seo_image_idx" ON "join" USING btree ("seo_image_id");
  CREATE INDEX "join__status_idx" ON "join" USING btree ("_status");
  CREATE UNIQUE INDEX "join_locales_locale_parent_id_unique" ON "join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_join_v_version_volunteer_items_order_idx" ON "_join_v_version_volunteer_items" USING btree ("_order");
  CREATE INDEX "_join_v_version_volunteer_items_parent_id_idx" ON "_join_v_version_volunteer_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_join_v_version_volunteer_items_locales_locale_parent_id_uni" ON "_join_v_version_volunteer_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_join_v_version_start_committee_steps_order_idx" ON "_join_v_version_start_committee_steps" USING btree ("_order");
  CREATE INDEX "_join_v_version_start_committee_steps_parent_id_idx" ON "_join_v_version_start_committee_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_join_v_version_start_committee_steps_locales_locale_parent_" ON "_join_v_version_start_committee_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_join_v_version_hero_version_hero_image_idx" ON "_join_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_join_v_version_cta_version_cta_image_idx" ON "_join_v" USING btree ("version_cta_image_id");
  CREATE INDEX "_join_v_version_seo_version_seo_image_idx" ON "_join_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_join_v_version_version__status_idx" ON "_join_v" USING btree ("version__status");
  CREATE INDEX "_join_v_created_at_idx" ON "_join_v" USING btree ("created_at");
  CREATE INDEX "_join_v_updated_at_idx" ON "_join_v" USING btree ("updated_at");
  CREATE INDEX "_join_v_snapshot_idx" ON "_join_v" USING btree ("snapshot");
  CREATE INDEX "_join_v_published_locale_idx" ON "_join_v" USING btree ("published_locale");
  CREATE INDEX "_join_v_latest_idx" ON "_join_v" USING btree ("latest");
  CREATE INDEX "_join_v_autosave_idx" ON "_join_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_join_v_locales_locale_parent_id_unique" ON "_join_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contact_channels_order_idx" ON "contact_channels" USING btree ("_order");
  CREATE INDEX "contact_channels_parent_id_idx" ON "contact_channels" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contact_channels_locales_locale_parent_id_unique" ON "contact_channels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contact_seo_seo_image_idx" ON "contact" USING btree ("seo_image_id");
  CREATE INDEX "contact__status_idx" ON "contact" USING btree ("_status");
  CREATE UNIQUE INDEX "contact_locales_locale_parent_id_unique" ON "contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contact_v_version_channels_order_idx" ON "_contact_v_version_channels" USING btree ("_order");
  CREATE INDEX "_contact_v_version_channels_parent_id_idx" ON "_contact_v_version_channels" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_contact_v_version_channels_locales_locale_parent_id_unique" ON "_contact_v_version_channels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contact_v_version_seo_version_seo_image_idx" ON "_contact_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_contact_v_version_version__status_idx" ON "_contact_v" USING btree ("version__status");
  CREATE INDEX "_contact_v_created_at_idx" ON "_contact_v" USING btree ("created_at");
  CREATE INDEX "_contact_v_updated_at_idx" ON "_contact_v" USING btree ("updated_at");
  CREATE INDEX "_contact_v_snapshot_idx" ON "_contact_v" USING btree ("snapshot");
  CREATE INDEX "_contact_v_published_locale_idx" ON "_contact_v" USING btree ("published_locale");
  CREATE INDEX "_contact_v_latest_idx" ON "_contact_v" USING btree ("latest");
  CREATE INDEX "_contact_v_autosave_idx" ON "_contact_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_contact_v_locales_locale_parent_id_unique" ON "_contact_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "legal_seo_seo_image_idx" ON "legal" USING btree ("seo_image_id");
  CREATE INDEX "legal__status_idx" ON "legal" USING btree ("_status");
  CREATE UNIQUE INDEX "legal_locales_locale_parent_id_unique" ON "legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_legal_v_version_seo_version_seo_image_idx" ON "_legal_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_legal_v_version_version__status_idx" ON "_legal_v" USING btree ("version__status");
  CREATE INDEX "_legal_v_created_at_idx" ON "_legal_v" USING btree ("created_at");
  CREATE INDEX "_legal_v_updated_at_idx" ON "_legal_v" USING btree ("updated_at");
  CREATE INDEX "_legal_v_snapshot_idx" ON "_legal_v" USING btree ("snapshot");
  CREATE INDEX "_legal_v_published_locale_idx" ON "_legal_v" USING btree ("published_locale");
  CREATE INDEX "_legal_v_latest_idx" ON "_legal_v" USING btree ("latest");
  CREATE INDEX "_legal_v_autosave_idx" ON "_legal_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_legal_v_locales_locale_parent_id_unique" ON "_legal_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_socials_order_idx" ON "site_settings_socials" USING btree ("_order");
  CREATE INDEX "site_settings_socials_parent_id_idx" ON "site_settings_socials" USING btree ("_parent_id");
  CREATE INDEX "site_settings_seo_seo_image_idx" ON "site_settings" USING btree ("seo_image_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_socials_order_idx" ON "_site_settings_v_version_socials" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_socials_parent_id_idx" ON "_site_settings_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_seo_version_seo_image_idx" ON "_site_settings_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_site_settings_v_locales_locale_parent_id_unique" ON "_site_settings_v_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "experiences" CASCADE;
  DROP TABLE "experiences_locales" CASCADE;
  DROP TABLE "experiences_rels" CASCADE;
  DROP TABLE "_experiences_v" CASCADE;
  DROP TABLE "_experiences_v_locales" CASCADE;
  DROP TABLE "_experiences_v_rels" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "events_locales" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_locales" CASCADE;
  DROP TABLE "faq" CASCADE;
  DROP TABLE "faq_locales" CASCADE;
  DROP TABLE "team" CASCADE;
  DROP TABLE "team_locales" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "committees_universities" CASCADE;
  DROP TABLE "committees_socials" CASCADE;
  DROP TABLE "committees" CASCADE;
  DROP TABLE "committees_locales" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_stats" CASCADE;
  DROP TABLE "home_stats_locales" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_locales" CASCADE;
  DROP TABLE "_home_v_version_stats" CASCADE;
  DROP TABLE "_home_v_version_stats_locales" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "_home_v_locales" CASCADE;
  DROP TABLE "about_milestones" CASCADE;
  DROP TABLE "about_milestones_locales" CASCADE;
  DROP TABLE "about_stats" CASCADE;
  DROP TABLE "about_stats_locales" CASCADE;
  DROP TABLE "about_values_items" CASCADE;
  DROP TABLE "about_values_items_locales" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "about_locales" CASCADE;
  DROP TABLE "_about_v_version_milestones" CASCADE;
  DROP TABLE "_about_v_version_milestones_locales" CASCADE;
  DROP TABLE "_about_v_version_stats" CASCADE;
  DROP TABLE "_about_v_version_stats_locales" CASCADE;
  DROP TABLE "_about_v_version_values_items" CASCADE;
  DROP TABLE "_about_v_version_values_items_locales" CASCADE;
  DROP TABLE "_about_v" CASCADE;
  DROP TABLE "_about_v_locales" CASCADE;
  DROP TABLE "students_benefits_items" CASCADE;
  DROP TABLE "students_benefits_items_locales" CASCADE;
  DROP TABLE "students_process_steps" CASCADE;
  DROP TABLE "students_process_steps_locales" CASCADE;
  DROP TABLE "students_stats" CASCADE;
  DROP TABLE "students_stats_locales" CASCADE;
  DROP TABLE "students" CASCADE;
  DROP TABLE "students_locales" CASCADE;
  DROP TABLE "_students_v_version_benefits_items" CASCADE;
  DROP TABLE "_students_v_version_benefits_items_locales" CASCADE;
  DROP TABLE "_students_v_version_process_steps" CASCADE;
  DROP TABLE "_students_v_version_process_steps_locales" CASCADE;
  DROP TABLE "_students_v_version_stats" CASCADE;
  DROP TABLE "_students_v_version_stats_locales" CASCADE;
  DROP TABLE "_students_v" CASCADE;
  DROP TABLE "_students_v_locales" CASCADE;
  DROP TABLE "companies_benefits_items" CASCADE;
  DROP TABLE "companies_benefits_items_locales" CASCADE;
  DROP TABLE "companies_process_steps" CASCADE;
  DROP TABLE "companies_process_steps_locales" CASCADE;
  DROP TABLE "companies_stats" CASCADE;
  DROP TABLE "companies_stats_locales" CASCADE;
  DROP TABLE "companies" CASCADE;
  DROP TABLE "companies_locales" CASCADE;
  DROP TABLE "companies_rels" CASCADE;
  DROP TABLE "_companies_v_version_benefits_items" CASCADE;
  DROP TABLE "_companies_v_version_benefits_items_locales" CASCADE;
  DROP TABLE "_companies_v_version_process_steps" CASCADE;
  DROP TABLE "_companies_v_version_process_steps_locales" CASCADE;
  DROP TABLE "_companies_v_version_stats" CASCADE;
  DROP TABLE "_companies_v_version_stats_locales" CASCADE;
  DROP TABLE "_companies_v" CASCADE;
  DROP TABLE "_companies_v_locales" CASCADE;
  DROP TABLE "_companies_v_rels" CASCADE;
  DROP TABLE "universities_benefits_items" CASCADE;
  DROP TABLE "universities_benefits_items_locales" CASCADE;
  DROP TABLE "universities_process_steps" CASCADE;
  DROP TABLE "universities_process_steps_locales" CASCADE;
  DROP TABLE "universities_stats" CASCADE;
  DROP TABLE "universities_stats_locales" CASCADE;
  DROP TABLE "universities" CASCADE;
  DROP TABLE "universities_locales" CASCADE;
  DROP TABLE "_universities_v_version_benefits_items" CASCADE;
  DROP TABLE "_universities_v_version_benefits_items_locales" CASCADE;
  DROP TABLE "_universities_v_version_process_steps" CASCADE;
  DROP TABLE "_universities_v_version_process_steps_locales" CASCADE;
  DROP TABLE "_universities_v_version_stats" CASCADE;
  DROP TABLE "_universities_v_version_stats_locales" CASCADE;
  DROP TABLE "_universities_v" CASCADE;
  DROP TABLE "_universities_v_locales" CASCADE;
  DROP TABLE "join_volunteer_items" CASCADE;
  DROP TABLE "join_volunteer_items_locales" CASCADE;
  DROP TABLE "join_start_committee_steps" CASCADE;
  DROP TABLE "join_start_committee_steps_locales" CASCADE;
  DROP TABLE "join" CASCADE;
  DROP TABLE "join_locales" CASCADE;
  DROP TABLE "_join_v_version_volunteer_items" CASCADE;
  DROP TABLE "_join_v_version_volunteer_items_locales" CASCADE;
  DROP TABLE "_join_v_version_start_committee_steps" CASCADE;
  DROP TABLE "_join_v_version_start_committee_steps_locales" CASCADE;
  DROP TABLE "_join_v" CASCADE;
  DROP TABLE "_join_v_locales" CASCADE;
  DROP TABLE "contact_channels" CASCADE;
  DROP TABLE "contact_channels_locales" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "contact_locales" CASCADE;
  DROP TABLE "_contact_v_version_channels" CASCADE;
  DROP TABLE "_contact_v_version_channels_locales" CASCADE;
  DROP TABLE "_contact_v" CASCADE;
  DROP TABLE "_contact_v_locales" CASCADE;
  DROP TABLE "legal" CASCADE;
  DROP TABLE "legal_locales" CASCADE;
  DROP TABLE "_legal_v" CASCADE;
  DROP TABLE "_legal_v_locales" CASCADE;
  DROP TABLE "site_settings_socials" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_socials" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  DROP TABLE "_site_settings_v_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_experiences_country";
  DROP TYPE "public"."enum_experiences_status";
  DROP TYPE "public"."enum__experiences_v_version_country";
  DROP TYPE "public"."enum__experiences_v_version_status";
  DROP TYPE "public"."enum__experiences_v_published_locale";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum__events_v_published_locale";
  DROP TYPE "public"."enum_faq_category";
  DROP TYPE "public"."enum_committees_socials_platform";
  DROP TYPE "public"."enum_committees_region";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_home_hero_primary_cta_type";
  DROP TYPE "public"."enum_home_hero_primary_cta_page";
  DROP TYPE "public"."enum_home_hero_secondary_cta_type";
  DROP TYPE "public"."enum_home_hero_secondary_cta_page";
  DROP TYPE "public"."enum_home_cta_button_type";
  DROP TYPE "public"."enum_home_cta_button_page";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__home_v_version_hero_primary_cta_page";
  DROP TYPE "public"."enum__home_v_version_hero_secondary_cta_type";
  DROP TYPE "public"."enum__home_v_version_hero_secondary_cta_page";
  DROP TYPE "public"."enum__home_v_version_cta_button_type";
  DROP TYPE "public"."enum__home_v_version_cta_button_page";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum__home_v_published_locale";
  DROP TYPE "public"."enum_about_status";
  DROP TYPE "public"."enum__about_v_version_status";
  DROP TYPE "public"."enum__about_v_published_locale";
  DROP TYPE "public"."enum_students_hero_primary_cta_type";
  DROP TYPE "public"."enum_students_hero_primary_cta_page";
  DROP TYPE "public"."enum_students_hero_secondary_cta_type";
  DROP TYPE "public"."enum_students_hero_secondary_cta_page";
  DROP TYPE "public"."enum_students_cta_button_type";
  DROP TYPE "public"."enum_students_cta_button_page";
  DROP TYPE "public"."enum_students_status";
  DROP TYPE "public"."enum__students_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__students_v_version_hero_primary_cta_page";
  DROP TYPE "public"."enum__students_v_version_hero_secondary_cta_type";
  DROP TYPE "public"."enum__students_v_version_hero_secondary_cta_page";
  DROP TYPE "public"."enum__students_v_version_cta_button_type";
  DROP TYPE "public"."enum__students_v_version_cta_button_page";
  DROP TYPE "public"."enum__students_v_version_status";
  DROP TYPE "public"."enum__students_v_published_locale";
  DROP TYPE "public"."enum_companies_hero_primary_cta_type";
  DROP TYPE "public"."enum_companies_hero_primary_cta_page";
  DROP TYPE "public"."enum_companies_hero_secondary_cta_type";
  DROP TYPE "public"."enum_companies_hero_secondary_cta_page";
  DROP TYPE "public"."enum_companies_cta_button_type";
  DROP TYPE "public"."enum_companies_cta_button_page";
  DROP TYPE "public"."enum_companies_status";
  DROP TYPE "public"."enum__companies_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__companies_v_version_hero_primary_cta_page";
  DROP TYPE "public"."enum__companies_v_version_hero_secondary_cta_type";
  DROP TYPE "public"."enum__companies_v_version_hero_secondary_cta_page";
  DROP TYPE "public"."enum__companies_v_version_cta_button_type";
  DROP TYPE "public"."enum__companies_v_version_cta_button_page";
  DROP TYPE "public"."enum__companies_v_version_status";
  DROP TYPE "public"."enum__companies_v_published_locale";
  DROP TYPE "public"."enum_universities_hero_primary_cta_type";
  DROP TYPE "public"."enum_universities_hero_primary_cta_page";
  DROP TYPE "public"."enum_universities_hero_secondary_cta_type";
  DROP TYPE "public"."enum_universities_hero_secondary_cta_page";
  DROP TYPE "public"."enum_universities_cta_button_type";
  DROP TYPE "public"."enum_universities_cta_button_page";
  DROP TYPE "public"."enum_universities_status";
  DROP TYPE "public"."enum__universities_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__universities_v_version_hero_primary_cta_page";
  DROP TYPE "public"."enum__universities_v_version_hero_secondary_cta_type";
  DROP TYPE "public"."enum__universities_v_version_hero_secondary_cta_page";
  DROP TYPE "public"."enum__universities_v_version_cta_button_type";
  DROP TYPE "public"."enum__universities_v_version_cta_button_page";
  DROP TYPE "public"."enum__universities_v_version_status";
  DROP TYPE "public"."enum__universities_v_published_locale";
  DROP TYPE "public"."enum_join_hero_primary_cta_type";
  DROP TYPE "public"."enum_join_hero_primary_cta_page";
  DROP TYPE "public"."enum_join_hero_secondary_cta_type";
  DROP TYPE "public"."enum_join_hero_secondary_cta_page";
  DROP TYPE "public"."enum_join_cta_button_type";
  DROP TYPE "public"."enum_join_cta_button_page";
  DROP TYPE "public"."enum_join_status";
  DROP TYPE "public"."enum__join_v_version_hero_primary_cta_type";
  DROP TYPE "public"."enum__join_v_version_hero_primary_cta_page";
  DROP TYPE "public"."enum__join_v_version_hero_secondary_cta_type";
  DROP TYPE "public"."enum__join_v_version_hero_secondary_cta_page";
  DROP TYPE "public"."enum__join_v_version_cta_button_type";
  DROP TYPE "public"."enum__join_v_version_cta_button_page";
  DROP TYPE "public"."enum__join_v_version_status";
  DROP TYPE "public"."enum__join_v_published_locale";
  DROP TYPE "public"."enum_contact_status";
  DROP TYPE "public"."enum__contact_v_version_status";
  DROP TYPE "public"."enum__contact_v_published_locale";
  DROP TYPE "public"."enum_legal_status";
  DROP TYPE "public"."enum__legal_v_version_status";
  DROP TYPE "public"."enum__legal_v_published_locale";
  DROP TYPE "public"."enum_site_settings_socials_platform";
  DROP TYPE "public"."enum__site_settings_v_version_socials_platform";`)
}
