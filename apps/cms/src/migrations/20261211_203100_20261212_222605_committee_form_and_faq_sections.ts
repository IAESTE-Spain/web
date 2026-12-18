import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "committee_sites_blocks_company_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_company_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_faq_questions_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_sites_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_sites_blocks_faq_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_company_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_company_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_faq_questions_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_sites_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_sites_v_blocks_faq_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_company_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_company_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_faq_questions_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "committee_pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "committee_pages_blocks_faq_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_company_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_company_form_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_faq_questions_locales" (
  	"question" varchar,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_committee_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_committee_pages_v_blocks_faq_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "committee_sites_blocks_company_form" ADD CONSTRAINT "committee_sites_blocks_company_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_company_form_locales" ADD CONSTRAINT "committee_sites_blocks_company_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_company_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_faq_questions" ADD CONSTRAINT "committee_sites_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_faq_questions_locales" ADD CONSTRAINT "committee_sites_blocks_faq_questions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_faq_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_faq" ADD CONSTRAINT "committee_sites_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_sites_blocks_faq_locales" ADD CONSTRAINT "committee_sites_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_sites_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_company_form" ADD CONSTRAINT "_committee_sites_v_blocks_company_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_company_form_locales" ADD CONSTRAINT "_committee_sites_v_blocks_company_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_company_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_faq_questions" ADD CONSTRAINT "_committee_sites_v_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_faq_questions_locales" ADD CONSTRAINT "_committee_sites_v_blocks_faq_questions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_faq_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_faq" ADD CONSTRAINT "_committee_sites_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_sites_v_blocks_faq_locales" ADD CONSTRAINT "_committee_sites_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_sites_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_company_form" ADD CONSTRAINT "committee_pages_blocks_company_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_company_form_locales" ADD CONSTRAINT "committee_pages_blocks_company_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_company_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_faq_questions" ADD CONSTRAINT "committee_pages_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_faq_questions_locales" ADD CONSTRAINT "committee_pages_blocks_faq_questions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_faq_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_faq" ADD CONSTRAINT "committee_pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committee_pages_blocks_faq_locales" ADD CONSTRAINT "committee_pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committee_pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_company_form" ADD CONSTRAINT "_committee_pages_v_blocks_company_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_company_form_locales" ADD CONSTRAINT "_committee_pages_v_blocks_company_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_company_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_faq_questions" ADD CONSTRAINT "_committee_pages_v_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_faq_questions_locales" ADD CONSTRAINT "_committee_pages_v_blocks_faq_questions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_faq_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_faq" ADD CONSTRAINT "_committee_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committee_pages_v_blocks_faq_locales" ADD CONSTRAINT "_committee_pages_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committee_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "committee_sites_blocks_company_form_order_idx" ON "committee_sites_blocks_company_form" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_company_form_parent_id_idx" ON "committee_sites_blocks_company_form" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_company_form_path_idx" ON "committee_sites_blocks_company_form" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_company_form_locales_locale_parent_id" ON "committee_sites_blocks_company_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_company_form_locales_parent_id_idx" ON "committee_sites_blocks_company_form_locales" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_faq_questions_order_idx" ON "committee_sites_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_faq_questions_parent_id_idx" ON "committee_sites_blocks_faq_questions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_sites_blocks_faq_questions_locales_locale_parent_i" ON "committee_sites_blocks_faq_questions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_faq_questions_locales_parent_id_idx" ON "committee_sites_blocks_faq_questions_locales" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_faq_order_idx" ON "committee_sites_blocks_faq" USING btree ("_order");
  CREATE INDEX "committee_sites_blocks_faq_parent_id_idx" ON "committee_sites_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "committee_sites_blocks_faq_path_idx" ON "committee_sites_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_sites_blocks_faq_locales_locale_parent_id_unique" ON "committee_sites_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_sites_blocks_faq_locales_parent_id_idx" ON "committee_sites_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_company_form_order_idx" ON "_committee_sites_v_blocks_company_form" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_company_form_parent_id_idx" ON "_committee_sites_v_blocks_company_form" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_company_form_path_idx" ON "_committee_sites_v_blocks_company_form" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_company_form_locales_locale_parent" ON "_committee_sites_v_blocks_company_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_company_form_locales_parent_id_idx" ON "_committee_sites_v_blocks_company_form_locales" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_faq_questions_order_idx" ON "_committee_sites_v_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_faq_questions_parent_id_idx" ON "_committee_sites_v_blocks_faq_questions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_faq_questions_locales_locale_paren" ON "_committee_sites_v_blocks_faq_questions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_faq_questions_locales_parent_i_idx" ON "_committee_sites_v_blocks_faq_questions_locales" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_faq_order_idx" ON "_committee_sites_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_committee_sites_v_blocks_faq_parent_id_idx" ON "_committee_sites_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_faq_path_idx" ON "_committee_sites_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_sites_v_blocks_faq_locales_locale_parent_id_uniqu" ON "_committee_sites_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_sites_v_blocks_faq_locales_parent_id_idx" ON "_committee_sites_v_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_company_form_order_idx" ON "committee_pages_blocks_company_form" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_company_form_parent_id_idx" ON "committee_pages_blocks_company_form" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_company_form_path_idx" ON "committee_pages_blocks_company_form" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_company_form_locales_locale_parent_id" ON "committee_pages_blocks_company_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_company_form_locales_parent_id_idx" ON "committee_pages_blocks_company_form_locales" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_faq_questions_order_idx" ON "committee_pages_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_faq_questions_parent_id_idx" ON "committee_pages_blocks_faq_questions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "committee_pages_blocks_faq_questions_locales_locale_parent_i" ON "committee_pages_blocks_faq_questions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_faq_questions_locales_parent_id_idx" ON "committee_pages_blocks_faq_questions_locales" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_faq_order_idx" ON "committee_pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "committee_pages_blocks_faq_parent_id_idx" ON "committee_pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "committee_pages_blocks_faq_path_idx" ON "committee_pages_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "committee_pages_blocks_faq_locales_locale_parent_id_unique" ON "committee_pages_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "committee_pages_blocks_faq_locales_parent_id_idx" ON "committee_pages_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_company_form_order_idx" ON "_committee_pages_v_blocks_company_form" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_company_form_parent_id_idx" ON "_committee_pages_v_blocks_company_form" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_company_form_path_idx" ON "_committee_pages_v_blocks_company_form" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_company_form_locales_locale_parent" ON "_committee_pages_v_blocks_company_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_company_form_locales_parent_id_idx" ON "_committee_pages_v_blocks_company_form_locales" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_faq_questions_order_idx" ON "_committee_pages_v_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_faq_questions_parent_id_idx" ON "_committee_pages_v_blocks_faq_questions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_faq_questions_locales_locale_paren" ON "_committee_pages_v_blocks_faq_questions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_faq_questions_locales_parent_i_idx" ON "_committee_pages_v_blocks_faq_questions_locales" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_faq_order_idx" ON "_committee_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_committee_pages_v_blocks_faq_parent_id_idx" ON "_committee_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_faq_path_idx" ON "_committee_pages_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_committee_pages_v_blocks_faq_locales_locale_parent_id_uniqu" ON "_committee_pages_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_committee_pages_v_blocks_faq_locales_parent_id_idx" ON "_committee_pages_v_blocks_faq_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "committee_sites_blocks_company_form" CASCADE;
  DROP TABLE "committee_sites_blocks_company_form_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_faq_questions" CASCADE;
  DROP TABLE "committee_sites_blocks_faq_questions_locales" CASCADE;
  DROP TABLE "committee_sites_blocks_faq" CASCADE;
  DROP TABLE "committee_sites_blocks_faq_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_company_form" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_company_form_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_faq_questions" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_faq_questions_locales" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_faq" CASCADE;
  DROP TABLE "_committee_sites_v_blocks_faq_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_company_form" CASCADE;
  DROP TABLE "committee_pages_blocks_company_form_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_faq_questions" CASCADE;
  DROP TABLE "committee_pages_blocks_faq_questions_locales" CASCADE;
  DROP TABLE "committee_pages_blocks_faq" CASCADE;
  DROP TABLE "committee_pages_blocks_faq_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_company_form" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_company_form_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_faq_questions" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_faq_questions_locales" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_committee_pages_v_blocks_faq_locales" CASCADE;`)
}
