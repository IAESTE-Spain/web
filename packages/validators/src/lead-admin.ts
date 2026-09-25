import { z } from "zod";

import { leadInterests, studyYears } from "./lead";
import { localeSchema } from "./locale-schema";
import { oneOrMany, paginationSchema, searchTerm } from "./query";

/**
 * Where a lead is in the double opt-in. Only `confirmed` leads receive
 * broadcasts.
 */
export const leadStatuses = ["pending", "confirmed", "unsubscribed"] as const;
export type LeadStatus = (typeof leadStatuses)[number];

/**
 * Segment filters, shared by the leads table, the CSV export and broadcast
 * audiences. Every field is optional; an empty object matches every lead.
 *
 * - `city` matches the committee city or the free-text city, ignoring case.
 * - `university`, `degree` and `q` match a substring, ignoring case. `q`
 *   searches name and email.
 * - `createdFrom` and `createdTo` are inclusive calendar days (UTC).
 */
export const leadFiltersSchema = z.object({
  status: oneOrMany(z.enum(leadStatuses)).optional(),
  interest: oneOrMany(z.enum(leadInterests)).optional(),
  studyYear: oneOrMany(z.enum(studyYears)).optional(),
  locale: oneOrMany(localeSchema).optional(),
  city: oneOrMany(z.string().trim().min(1).max(120)).optional(),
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
export type LeadListQuery = z.output<typeof leadListQuerySchema>;

/** One lead as the admin endpoints return it. Timestamps are ISO 8601. */
export const leadRecordSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  name: z.string(),
  city: z.string(),
  cityOther: z.string().nullable(),
  university: z.string(),
  degree: z.string(),
  studyYear: z.enum(studyYears),
  interest: z.enum(leadInterests),
  locale: localeSchema,
  utmSource: z.string().nullable(),
  utmMedium: z.string().nullable(),
  utmCampaign: z.string().nullable(),
  status: z.enum(leadStatuses),
  consentAt: z.iso.datetime(),
  consentIp: z.string().nullable(),
  confirmedAt: z.iso.datetime().nullable(),
  unsubscribedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
export type LeadRecord = z.output<typeof leadRecordSchema>;

/**
 * `GET /v1/admin/leads/uncovered-cities` query. Committees live in the CMS,
 * so the caller passes the cities that already have one (names or slugs;
 * matching ignores case, accents and punctuation).
 */
export const uncoveredCitiesQuerySchema = z.object({
  committee: oneOrMany(z.string().trim().min(1).max(120)).default([]),
  status: oneOrMany(z.enum(leadStatuses)).optional(),
});
export type UncoveredCitiesQuery = z.output<typeof uncoveredCitiesQuerySchema>;

/** One city with leads but no committee, for expansion planning. */
export interface UncoveredCity {
  /** The most common spelling people used for this city. */
  city: string;
  /** Every lead in the city, whatever its status. */
  leads: number;
  confirmed: number;
  /** When the most recent lead from this city arrived (ISO 8601). */
  latestAt: string;
}

/**
 * Reduces a city name to a comparable key: lower case, no accents, words
 * joined with `-`. "València", "valencia" and "Valencia " share a key.
 */
export function cityKey(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
