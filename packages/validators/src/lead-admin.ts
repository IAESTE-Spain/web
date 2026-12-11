import { z } from "zod";

import { leadInterests, studyYears } from "./lead";
import { localeSchema } from "./locale-schema";
import { oneOrMany, paginationSchema, searchTerm } from "./query";

/**
 * Where a lead is in the newsletter's double opt-in. `not_subscribed` never
 * asked for it. Only `confirmed` leads receive broadcasts.
 */
export const leadStatuses = [
  "pending",
  "confirmed",
  "unsubscribed",
  "not_subscribed",
] as const;
export type LeadStatus = (typeof leadStatuses)[number];

/** `committee` filter value for leads whose university has no committee. */
export const NO_COMMITTEE = "none";

/**
 * Segment filters, shared by the leads table, the CSV export and broadcast
 * audiences. Every field is optional; an empty object matches every lead.
 *
 * - `committee` takes committee slugs, plus `NO_COMMITTEE` for leads that
 *   belong to none.
 * - `university`, `degree` and `q` match a substring, ignoring case. `q`
 *   searches name and email.
 * - `createdFrom` and `createdTo` are inclusive calendar days (UTC).
 */
export const leadFiltersSchema = z.object({
  status: oneOrMany(z.enum(leadStatuses)).optional(),
  interest: oneOrMany(z.enum(leadInterests)).optional(),
  studyYear: oneOrMany(z.enum(studyYears)).optional(),
  locale: oneOrMany(localeSchema).optional(),
  committee: oneOrMany(
    z
      .string()
      .trim()
      .regex(/^[a-z0-9-]{1,120}$/),
  ).optional(),
  university: searchTerm.optional(),
  degree: searchTerm.optional(),
  q: searchTerm.optional(),
  createdFrom: z.iso.date().optional(),
  createdTo: z.iso.date().optional(),
});

export type LeadFiltersInput = z.input<typeof leadFiltersSchema>;
export type LeadFilters = z.output<typeof leadFiltersSchema>;

/** `GET /v1/admin/leads` query. */
export const leadListQuerySchema = leadFiltersSchema.extend(
  paginationSchema.shape,
);

/** One lead as the admin endpoints return it. Timestamps are ISO 8601. */
export const leadRecordSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  name: z.string(),
  /** Null for a lead that is not a student. */
  university: z.string().nullable(),
  /** The company or university someone writes for. */
  organisation: z.string().nullable(),
  /** Slug of the committee the lead belongs to, or null for the national office. */
  committee: z.string().nullable(),
  degree: z.string().nullable(),
  studyYear: z.enum(studyYears).nullable(),
  phone: z.string().nullable(),
  message: z.string().nullable(),
  interest: z.enum(leadInterests),
  locale: localeSchema,
  utmSource: z.string().nullable(),
  utmMedium: z.string().nullable(),
  utmCampaign: z.string().nullable(),
  status: z.enum(leadStatuses),
  /** Null when the person has never asked for the newsletter. */
  consentAt: z.iso.datetime().nullable(),
  consentIp: z.string().nullable(),
  confirmedAt: z.iso.datetime().nullable(),
  unsubscribedAt: z.iso.datetime().nullable(),
  /** When the team marked the person as a committee member. */
  joinedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
export type LeadRecord = z.output<typeof leadRecordSchema>;

/** `PATCH /v1/admin/leads/:id` body. */
export const leadUpdateSchema = z.object({ joined: z.boolean() });

/** The leads of one calendar month, in Spanish time. */
export interface MonthlyLeads {
  /** `YYYY-MM`. */
  month: string;
  /** Students whose university has a committee. */
  withCommittee: number;
  /** Students whose university has none. */
  withoutCommittee: number;
  companies: number;
  /** The month's leads since marked as members. */
  joined: number;
}

/** `GET /v1/admin/leads/uncovered-universities` query. */
export const uncoveredUniversitiesQuerySchema = z.object({
  status: oneOrMany(z.enum(leadStatuses)).optional(),
});

/**
 * One university with leads but no committee, for expansion planning. Only
 * leads stored without a committee count.
 */
export interface UncoveredUniversity {
  /** The most common spelling people used for this university. */
  university: string;
  /** Every lead from the university, whatever its status. */
  leads: number;
  confirmed: number;
  /** When the most recent lead from this university arrived (ISO 8601). */
  latestAt: string;
}

/**
 * Reduces a name to a comparable key: lower case, no accents, words joined
 * with `-`. "València", "valencia" and "Valencia " share a key.
 */
export function nameKey(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * The keys a committee's university answers to: its name and its short
 * name, through `nameKey`. A lead's university matches when its key is one
 * of them.
 */
export function universityKeys(university: {
  name?: string | null;
  shortName?: string | null;
}): string[] {
  return [university.name, university.shortName]
    .map((name) => nameKey(name ?? ""))
    .filter(Boolean);
}
