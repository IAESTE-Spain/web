import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_cocon_information_places_kind" AS ENUM('stay', 'workshops', 'dinners', 'tour');
  CREATE TYPE "public"."enum_cocon_workshops_sessions_workshops_level" AS ENUM('basic', 'advanced');
  CREATE TYPE "public"."enum__cocon_v_version_information_places_kind" AS ENUM('stay', 'workshops', 'dinners', 'tour');
  CREATE TYPE "public"."enum__cocon_v_version_workshops_sessions_workshops_level" AS ENUM('basic', 'advanced');
  CREATE TABLE "cocon_information_places_routes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"lines" varchar
  );
  
  CREATE TABLE "cocon_information_places_routes_locales" (
  	"to" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_information_places" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"kind" "enum_cocon_information_places_kind" DEFAULT 'stay',
  	"map_url" varchar
  );
  
  CREATE TABLE "cocon_information_places_locales" (
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_arrival_journeys" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar
  );
  
  CREATE TABLE "cocon_arrival_journeys_locales" (
  	"name" varchar,
  	"note" varchar,
  	"duration" varchar,
  	"price" varchar,
  	"steps" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_workshops_sessions_workshops" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"level" "enum_cocon_workshops_sessions_workshops_level",
  	"leaders" varchar,
  	"slug" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "cocon_workshops_sessions_workshops_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "cocon_workshops_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"time" varchar
  );
  
  CREATE TABLE "cocon_workshops_sessions_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_information_places_routes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"lines" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_information_places_routes_locales" (
  	"to" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_information_places" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"kind" "enum__cocon_v_version_information_places_kind" DEFAULT 'stay',
  	"map_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_information_places_locales" (
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_arrival_journeys" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_arrival_journeys_locales" (
  	"name" varchar,
  	"note" varchar,
  	"duration" varchar,
  	"price" varchar,
  	"steps" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_workshops_sessions_workshops" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"level" "enum__cocon_v_version_workshops_sessions_workshops_level",
  	"leaders" varchar,
  	"slug" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_workshops_sessions_workshops_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_cocon_v_version_workshops_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"time" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cocon_v_version_workshops_sessions_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "cocon" ADD COLUMN "fees_amount" varchar;
  ALTER TABLE "cocon_locales" ADD COLUMN "dateline" varchar;
  ALTER TABLE "cocon_locales" ADD COLUMN "fees_included" varchar;
  ALTER TABLE "cocon_locales" ADD COLUMN "fees_excluded" varchar;
  ALTER TABLE "_cocon_v" ADD COLUMN "version_fees_amount" varchar;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_dateline" varchar;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_fees_included" varchar;
  ALTER TABLE "_cocon_v_locales" ADD COLUMN "version_fees_excluded" varchar;
  ALTER TABLE "cocon_information_places_routes" ADD CONSTRAINT "cocon_information_places_routes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_information_places"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_information_places_routes_locales" ADD CONSTRAINT "cocon_information_places_routes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_information_places_routes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_information_places" ADD CONSTRAINT "cocon_information_places_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_information_places_locales" ADD CONSTRAINT "cocon_information_places_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_information_places"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_arrival_journeys" ADD CONSTRAINT "cocon_arrival_journeys_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_arrival_journeys_locales" ADD CONSTRAINT "cocon_arrival_journeys_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_arrival_journeys"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_workshops_sessions_workshops" ADD CONSTRAINT "cocon_workshops_sessions_workshops_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cocon_workshops_sessions_workshops" ADD CONSTRAINT "cocon_workshops_sessions_workshops_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_workshops_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_workshops_sessions_workshops_locales" ADD CONSTRAINT "cocon_workshops_sessions_workshops_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_workshops_sessions_workshops"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_workshops_sessions" ADD CONSTRAINT "cocon_workshops_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cocon_workshops_sessions_locales" ADD CONSTRAINT "cocon_workshops_sessions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cocon_workshops_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_information_places_routes" ADD CONSTRAINT "_cocon_v_version_information_places_routes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_information_places"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_information_places_routes_locales" ADD CONSTRAINT "_cocon_v_version_information_places_routes_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_information_places_routes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_information_places" ADD CONSTRAINT "_cocon_v_version_information_places_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_information_places_locales" ADD CONSTRAINT "_cocon_v_version_information_places_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_information_places"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_arrival_journeys" ADD CONSTRAINT "_cocon_v_version_arrival_journeys_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_arrival_journeys_locales" ADD CONSTRAINT "_cocon_v_version_arrival_journeys_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_arrival_journeys"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_sessions_workshops" ADD CONSTRAINT "_cocon_v_version_workshops_sessions_workshops_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_sessions_workshops" ADD CONSTRAINT "_cocon_v_version_workshops_sessions_workshops_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_workshops_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_sessions_workshops_locales" ADD CONSTRAINT "_cocon_v_version_workshops_sessions_workshops_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_workshops_sessions_workshops"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_sessions" ADD CONSTRAINT "_cocon_v_version_workshops_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cocon_v_version_workshops_sessions_locales" ADD CONSTRAINT "_cocon_v_version_workshops_sessions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cocon_v_version_workshops_sessions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "cocon_information_places_routes_order_idx" ON "cocon_information_places_routes" USING btree ("_order");
  CREATE INDEX "cocon_information_places_routes_parent_id_idx" ON "cocon_information_places_routes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_information_places_routes_locales_locale_parent_id_uni" ON "cocon_information_places_routes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_information_places_order_idx" ON "cocon_information_places" USING btree ("_order");
  CREATE INDEX "cocon_information_places_parent_id_idx" ON "cocon_information_places" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_information_places_locales_locale_parent_id_unique" ON "cocon_information_places_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_arrival_journeys_order_idx" ON "cocon_arrival_journeys" USING btree ("_order");
  CREATE INDEX "cocon_arrival_journeys_parent_id_idx" ON "cocon_arrival_journeys" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_arrival_journeys_locales_locale_parent_id_unique" ON "cocon_arrival_journeys_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_workshops_sessions_workshops_order_idx" ON "cocon_workshops_sessions_workshops" USING btree ("_order");
  CREATE INDEX "cocon_workshops_sessions_workshops_parent_id_idx" ON "cocon_workshops_sessions_workshops" USING btree ("_parent_id");
  CREATE INDEX "cocon_workshops_sessions_workshops_image_idx" ON "cocon_workshops_sessions_workshops" USING btree ("image_id");
  CREATE UNIQUE INDEX "cocon_workshops_sessions_workshops_locales_locale_parent_id_" ON "cocon_workshops_sessions_workshops_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "cocon_workshops_sessions_order_idx" ON "cocon_workshops_sessions" USING btree ("_order");
  CREATE INDEX "cocon_workshops_sessions_parent_id_idx" ON "cocon_workshops_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "cocon_workshops_sessions_locales_locale_parent_id_unique" ON "cocon_workshops_sessions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_information_places_routes_order_idx" ON "_cocon_v_version_information_places_routes" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_information_places_routes_parent_id_idx" ON "_cocon_v_version_information_places_routes" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_information_places_routes_locales_locale_pa" ON "_cocon_v_version_information_places_routes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_information_places_order_idx" ON "_cocon_v_version_information_places" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_information_places_parent_id_idx" ON "_cocon_v_version_information_places" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_information_places_locales_locale_parent_id" ON "_cocon_v_version_information_places_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_arrival_journeys_order_idx" ON "_cocon_v_version_arrival_journeys" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_arrival_journeys_parent_id_idx" ON "_cocon_v_version_arrival_journeys" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_arrival_journeys_locales_locale_parent_id_u" ON "_cocon_v_version_arrival_journeys_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_workshops_sessions_workshops_order_idx" ON "_cocon_v_version_workshops_sessions_workshops" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_workshops_sessions_workshops_parent_id_idx" ON "_cocon_v_version_workshops_sessions_workshops" USING btree ("_parent_id");
  CREATE INDEX "_cocon_v_version_workshops_sessions_workshops_image_idx" ON "_cocon_v_version_workshops_sessions_workshops" USING btree ("image_id");
  CREATE UNIQUE INDEX "_cocon_v_version_workshops_sessions_workshops_locales_locale" ON "_cocon_v_version_workshops_sessions_workshops_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cocon_v_version_workshops_sessions_order_idx" ON "_cocon_v_version_workshops_sessions" USING btree ("_order");
  CREATE INDEX "_cocon_v_version_workshops_sessions_parent_id_idx" ON "_cocon_v_version_workshops_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_cocon_v_version_workshops_sessions_locales_locale_parent_id" ON "_cocon_v_version_workshops_sessions_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "cocon_information_places_routes" CASCADE;
  DROP TABLE "cocon_information_places_routes_locales" CASCADE;
  DROP TABLE "cocon_information_places" CASCADE;
  DROP TABLE "cocon_information_places_locales" CASCADE;
  DROP TABLE "cocon_arrival_journeys" CASCADE;
  DROP TABLE "cocon_arrival_journeys_locales" CASCADE;
  DROP TABLE "cocon_workshops_sessions_workshops" CASCADE;
  DROP TABLE "cocon_workshops_sessions_workshops_locales" CASCADE;
  DROP TABLE "cocon_workshops_sessions" CASCADE;
  DROP TABLE "cocon_workshops_sessions_locales" CASCADE;
  DROP TABLE "_cocon_v_version_information_places_routes" CASCADE;
  DROP TABLE "_cocon_v_version_information_places_routes_locales" CASCADE;
  DROP TABLE "_cocon_v_version_information_places" CASCADE;
  DROP TABLE "_cocon_v_version_information_places_locales" CASCADE;
  DROP TABLE "_cocon_v_version_arrival_journeys" CASCADE;
  DROP TABLE "_cocon_v_version_arrival_journeys_locales" CASCADE;
  DROP TABLE "_cocon_v_version_workshops_sessions_workshops" CASCADE;
  DROP TABLE "_cocon_v_version_workshops_sessions_workshops_locales" CASCADE;
  DROP TABLE "_cocon_v_version_workshops_sessions" CASCADE;
  DROP TABLE "_cocon_v_version_workshops_sessions_locales" CASCADE;
  ALTER TABLE "cocon" DROP COLUMN "fees_amount";
  ALTER TABLE "cocon_locales" DROP COLUMN "dateline";
  ALTER TABLE "cocon_locales" DROP COLUMN "fees_included";
  ALTER TABLE "cocon_locales" DROP COLUMN "fees_excluded";
  ALTER TABLE "_cocon_v" DROP COLUMN "version_fees_amount";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_dateline";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_fees_included";
  ALTER TABLE "_cocon_v_locales" DROP COLUMN "version_fees_excluded";
  DROP TYPE "public"."enum_cocon_information_places_kind";
  DROP TYPE "public"."enum_cocon_workshops_sessions_workshops_level";
  DROP TYPE "public"."enum__cocon_v_version_information_places_kind";
  DROP TYPE "public"."enum__cocon_v_version_workshops_sessions_workshops_level";`)
}
