ALTER TYPE "public"."lead_status" ADD VALUE 'not_subscribed';--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "university" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "university_key" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "degree" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "study_year" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "phone" text;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "organisation" text;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "message" text;