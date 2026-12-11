import { index, pgEnum, pgTable, uniqueIndex } from "drizzle-orm/pg-core";

import type { BroadcastFilters } from "@iaeste/validators/broadcast";
import type { LeadInterest, StudyYear } from "@iaeste/validators/lead";
import type { Locale } from "@iaeste/validators/locale";
import {
  broadcastRecipientStatuses,
  broadcastStatuses,
} from "@iaeste/validators/broadcast";
import { leadStatuses } from "@iaeste/validators/lead-admin";

export const leadStatus = pgEnum("lead_status", leadStatuses);

/**
 * People who filled in a lead form. With the newsletter box ticked a row
 * starts as `pending` and becomes `confirmed` after the double opt-in;
 * otherwise it is `not_subscribed`.
 *
 * `email` is unique: submitting the form again reuses the row rather than
 * adding one.
 */
export const leads = pgTable(
  "leads",
  (t) => ({
    id: t.uuid().primaryKey().defaultRandom(),
    email: t.text().notNull().unique(),
    name: t.text().notNull(),
    /** Null for a lead that is not a student, with `universityKey`. */
    university: t.text(),
    /**
     * `nameKey()` of `university`. Filters and the report of universities
     * without a committee group by it, so spellings that differ only in case
     * or accents count as one university.
     */
    universityKey: t.text("university_key"),
    /**
     * Slug of the local committee whose university the person chose, or null
     * when no active committee lists it. The CMS owns committees, so this is
     * a plain value rather than a foreign key.
     */
    committee: t.text(),
    degree: t.text(),
    studyYear: t.text("study_year").$type<StudyYear>(),
    phone: t.text(),
    /** The company or university someone writes for. */
    organisation: t.text(),
    message: t.text(),
    interest: t.text().$type<LeadInterest>().notNull(),
    locale: t.text().$type<Locale>().notNull(),
    utmSource: t.text("utm_source"),
    utmMedium: t.text("utm_medium"),
    utmCampaign: t.text("utm_campaign"),
    status: leadStatus().notNull().default("pending"),
    /**
     * When and from where marketing consent was last given. Null when the
     * person has never asked for the newsletter.
     */
    consentAt: t.timestamp("consent_at", { withTimezone: true }),
    consentIp: t.text("consent_ip"),
    /**
     * SHA-256 of the opt-in token. The token itself only exists in the
     * email, so a database leak cannot confirm anyone.
     */
    confirmTokenHash: t.text("confirm_token_hash").unique(),
    confirmTokenExpiresAt: t.timestamp("confirm_token_expires_at", {
      withTimezone: true,
    }),
    /**
     * Opaque token in every broadcast's unsubscribe link. Stored as is,
     * because each broadcast has to put it in a URL.
     */
    unsubscribeToken: t.text("unsubscribe_token").notNull().unique(),
    confirmedAt: t.timestamp("confirmed_at", { withTimezone: true }),
    unsubscribedAt: t.timestamp("unsubscribed_at", { withTimezone: true }),
    /** When the team marked the person as a committee member. */
    joinedAt: t.timestamp("joined_at", { withTimezone: true }),
    createdAt: t
      .timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: t
      .timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdateFn(() => new Date()),
  }),
  (table) => [
    index("leads_status_idx").on(table.status),
    index("leads_created_at_idx").on(table.createdAt),
    index("leads_university_key_idx").on(table.universityKey),
    index("leads_committee_idx").on(table.committee),
  ],
);

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;

export const broadcastStatus = pgEnum("broadcast_status", broadcastStatuses);

/**
 * An email written in the CMS and sent to the confirmed leads that match
 * `filters`. Only drafts can be edited. The counters are refreshed from
 * `broadcast_recipients` while sending, so they survive a lead being erased.
 */
export const broadcasts = pgTable("broadcasts", (t) => ({
  id: t.uuid().primaryKey().defaultRandom(),
  subject: t.text().notNull(),
  /** Markdown with `{{placeholders}}`. */
  body: t.text().notNull(),
  filters: t.jsonb().$type<BroadcastFilters>().notNull().default({}),
  status: broadcastStatus().notNull().default("draft"),
  recipientCount: t.integer("recipient_count").notNull().default(0),
  queuedCount: t.integer("queued_count").notNull().default(0),
  sentCount: t.integer("sent_count").notNull().default(0),
  failedCount: t.integer("failed_count").notNull().default(0),
  skippedCount: t.integer("skipped_count").notNull().default(0),
  /** Why the last send attempt stopped, when it did. */
  lastError: t.text("last_error"),
  sendStartedAt: t.timestamp("send_started_at", { withTimezone: true }),
  sentAt: t.timestamp("sent_at", { withTimezone: true }),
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

export type Broadcast = typeof broadcasts.$inferSelect;
export type NewBroadcast = typeof broadcasts.$inferInsert;

export const broadcastRecipientStatus = pgEnum(
  "broadcast_recipient_status",
  broadcastRecipientStatuses,
);

/**
 * The send log: one row per person a broadcast was addressed to. The
 * audience is snapshotted here when sending starts, and each row records what
 * the mail provider answered. A lead who unsubscribes before their row goes
 * out is `skipped`.
 */
export const broadcastRecipients = pgTable(
  "broadcast_recipients",
  (t) => ({
    id: t.uuid().primaryKey().defaultRandom(),
    broadcastId: t
      .uuid("broadcast_id")
      .notNull()
      .references(() => broadcasts.id, { onDelete: "cascade" }),
    leadId: t
      .uuid("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    email: t.text().notNull(),
    status: broadcastRecipientStatus().notNull().default("queued"),
    providerMessageId: t.text("provider_message_id"),
    error: t.text(),
    sentAt: t.timestamp("sent_at", { withTimezone: true }),
    createdAt: t
      .timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  }),
  (table) => [
    uniqueIndex("broadcast_recipients_broadcast_lead_idx").on(
      table.broadcastId,
      table.leadId,
    ),
    index("broadcast_recipients_status_idx").on(
      table.broadcastId,
      table.status,
    ),
  ],
);

export type BroadcastRecipient = typeof broadcastRecipients.$inferSelect;
