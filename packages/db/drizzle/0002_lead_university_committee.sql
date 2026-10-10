ALTER TABLE "leads" ADD COLUMN "university_key" text;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "committee" text;--> statement-breakpoint
CREATE INDEX "leads_university_key_idx" ON "leads" USING btree ("university_key");--> statement-breakpoint
CREATE INDEX "leads_committee_idx" ON "leads" USING btree ("committee");