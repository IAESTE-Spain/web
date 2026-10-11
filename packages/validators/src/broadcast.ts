import { z } from "zod";

import { leadFiltersSchema } from "./lead-admin";
import { localeSchema } from "./locale-schema";
import { paginationSchema } from "./query";

/**
 * Placeholders a broadcast may use, filled in per recipient at send time.
 * The set is closed: an unknown `{{placeholder}}` is a validation error when
 * the draft is saved, not a literal "{{nmae}}" in every inbox.
 */
export const broadcastPlaceholders = ["name", "university"] as const;
export type BroadcastPlaceholder = (typeof broadcastPlaceholders)[number];
export type BroadcastPlaceholderValues = Record<BroadcastPlaceholder, string>;

const placeholderPattern = /\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g;

function isKnownPlaceholder(name: string): name is BroadcastPlaceholder {
  return (broadcastPlaceholders as readonly string[]).includes(name);
}

/** Placeholder names in `text` that are not supported, in order, once each. */
export function findUnknownPlaceholders(text: string): string[] {
  const unknown = new Set<string>();
  for (const [, name = ""] of text.matchAll(placeholderPattern)) {
    if (!isKnownPlaceholder(name)) unknown.add(name);
  }
  return [...unknown];
}

/**
 * Replaces every known placeholder in `text`. `escape` is applied to each
 * value before it is inserted, so a body rendered as markdown can escape
 * names that contain markdown syntax. Unknown placeholders are left as
 * written; validation already rejects them.
 */
export function applyPlaceholders(
  text: string,
  values: BroadcastPlaceholderValues,
  escape: (value: string) => string = (value) => value,
): string {
  return text.replace(placeholderPattern, (match, name: string) =>
    isKnownPlaceholder(name) ? escape(values[name]) : match,
  );
}

function withKnownPlaceholders(schema: z.ZodString) {
  return schema.superRefine((value, ctx) => {
    const unknown = findUnknownPlaceholders(value);
    if (unknown.length === 0) return;
    const list = (names: readonly string[]) =>
      names.map((name) => `{{${name}}}`).join(", ");
    ctx.addIssue({
      code: "custom",
      message: `Unknown placeholder ${list(unknown)}. Use ${list(broadcastPlaceholders)}.`,
    });
  });
}

export const BROADCAST_SUBJECT_MAX = 150;
export const BROADCAST_BODY_MAX = 20_000;

/**
 * Who a broadcast goes to. The lead filters without `status`: broadcasts only
 * ever reach confirmed leads.
 */
export const broadcastFiltersSchema = leadFiltersSchema.omit({ status: true });
export type BroadcastFiltersInput = z.input<typeof broadcastFiltersSchema>;
export type BroadcastFilters = z.output<typeof broadcastFiltersSchema>;

const subject = withKnownPlaceholders(
  z.string().trim().min(1).max(BROADCAST_SUBJECT_MAX),
);
/** Markdown. Placeholders are filled in before it is rendered. */
const body = withKnownPlaceholders(
  z.string().trim().min(1).max(BROADCAST_BODY_MAX),
);

/** `POST /v1/admin/broadcasts`: a new draft. */
export const broadcastDraftSchema = z.object({
  subject,
  body,
  filters: broadcastFiltersSchema.default({}),
});
export type BroadcastDraftInput = z.input<typeof broadcastDraftSchema>;
export type BroadcastDraft = z.output<typeof broadcastDraftSchema>;

/** `PATCH /v1/admin/broadcasts/:id`: change a draft. Omitted fields stay. */
export const broadcastUpdateSchema = z.object({
  subject: subject.optional(),
  body: body.optional(),
  filters: broadcastFiltersSchema.optional(),
});
export type BroadcastUpdateInput = z.input<typeof broadcastUpdateSchema>;
export type BroadcastUpdate = z.output<typeof broadcastUpdateSchema>;

/** `POST /v1/admin/broadcasts/audience`: how many people a filter reaches. */
export const broadcastAudienceSchema = z.object({
  filters: broadcastFiltersSchema.default({}),
});

/** `POST /v1/admin/broadcasts/preview`: render unsaved content. */
export const broadcastPreviewSchema = z.object({
  subject,
  body,
  locale: localeSchema.default("es"),
});

/**
 * `POST /v1/admin/broadcasts/:id/test`: send one copy to `to`, rendered with
 * sample placeholder values and the footer in `locale`.
 */
export const broadcastTestSchema = z.object({
  to: z.string().trim().toLowerCase().pipe(z.email()),
  locale: localeSchema.default("es"),
});

/**
 * `POST /v1/admin/broadcasts/:id/send`. `expectedRecipients` is the count
 * the operator confirmed; the send is refused if the audience has changed.
 */
export const broadcastSendSchema = z.object({
  expectedRecipients: z.number().int().min(0),
});

export const broadcastListQuerySchema = paginationSchema;

export const broadcastStatuses = [
  "draft",
  "sending",
  "sent",
  "failed",
] as const;
export type BroadcastStatus = (typeof broadcastStatuses)[number];

/**
 * A `sending` broadcast whose `updatedAt` has not moved for this long is
 * assumed to belong to a crashed process and may be resumed.
 */
export const STALE_SEND_MS = 10 * 60 * 1000;

export const broadcastRecipientStatuses = [
  "queued",
  "sent",
  "failed",
  "skipped",
] as const;
export type BroadcastRecipientStatus =
  (typeof broadcastRecipientStatuses)[number];

/** Per-recipient counts. All zero until the broadcast is sent. */
export interface BroadcastStats {
  recipients: number;
  queued: number;
  sent: number;
  failed: number;
  skipped: number;
}

/** A broadcast as the admin endpoints return it. Timestamps are ISO 8601. */
export interface BroadcastRecord {
  id: string;
  subject: string;
  body: string;
  filters: BroadcastFilters;
  status: BroadcastStatus;
  stats: BroadcastStats;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
  sendStartedAt: string | null;
  sentAt: string | null;
}

/** One line of a broadcast's send log. */
export interface BroadcastRecipientRecord {
  id: string;
  leadId: string;
  email: string;
  status: BroadcastRecipientStatus;
  providerMessageId: string | null;
  error: string | null;
  sentAt: string | null;
}
