DROP INDEX "leads_city_key_idx";--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "consent_at" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "city";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "city_other";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "city_key";