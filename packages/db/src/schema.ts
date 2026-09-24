import { pgEnum, pgTable } from "drizzle-orm/pg-core";

export const leadStatus = pgEnum("lead_status", [
  "pending",
  "confirmed",
  "unsubscribed",
]);

/**
 * People who filled in the lead form. A row starts as `pending` and becomes
 * `confirmed` after the double opt-in. Columns mirror
 * `@iaeste/validators/lead`; keep the two in step.
 */
export const leads = pgTable("leads", (t) => ({
  id: t.uuid().primaryKey().defaultRandom(),
  email: t.text().notNull().unique(),
  name: t.text().notNull(),
  city: t.text().notNull(),
  cityOther: t.text("city_other"),
  university: t.text().notNull(),
  degree: t.text().notNull(),
  studyYear: t.text("study_year").notNull(),
  interest: t.text().notNull(),
  locale: t.text().notNull(),
  utmSource: t.text("utm_source"),
  utmMedium: t.text("utm_medium"),
  utmCampaign: t.text("utm_campaign"),
  status: leadStatus().notNull().default("pending"),
  consentAt: t.timestamp("consent_at", { withTimezone: true }).notNull(),
  consentIp: t.text("consent_ip"),
  confirmedAt: t.timestamp("confirmed_at", { withTimezone: true }),
  unsubscribedAt: t.timestamp("unsubscribed_at", { withTimezone: true }),
  createdAt: t
    .timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: t
    .timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdateFn(() => new Date()),
}));

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
