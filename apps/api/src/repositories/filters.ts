import type { LeadFilters } from "@iaeste/validators/lead-admin";
import { NO_COMMITTEE } from "@iaeste/validators/lead-admin";

import type { Lead } from "./types";

/** Midnight UTC at the start of a `YYYY-MM-DD` day. */
export function startOfDay(day: string): Date {
  return new Date(`${day}T00:00:00.000Z`);
}

/** Midnight UTC at the start of the day after `day`, for inclusive ranges. */
export function dayAfter(day: string): Date {
  const date = startOfDay(day);
  date.setUTCDate(date.getUTCDate() + 1);
  return date;
}

const includes = (haystack: string | null, needle: string) =>
  (haystack ?? "").toLowerCase().includes(needle.toLowerCase());

/**
 * The lead filter as a predicate. Mirrors `leadConditions` in
 * `drizzle-leads.ts`; the repository contract tests hold the two together.
 */
export function matchesLeadFilters(lead: Lead, filters: LeadFilters): boolean {
  const inList = <T>(list: readonly T[] | undefined, value: T | null) =>
    !list?.length || (value !== null && list.includes(value));

  return (
    inList(filters.status, lead.status) &&
    inList(filters.interest, lead.interest) &&
    inList(filters.studyYear, lead.studyYear) &&
    inList(filters.locale, lead.locale) &&
    inList(filters.committee, lead.committee ?? NO_COMMITTEE) &&
    (!filters.university || includes(lead.university, filters.university)) &&
    (!filters.degree || includes(lead.degree, filters.degree)) &&
    (!filters.q ||
      includes(lead.name, filters.q) ||
      includes(lead.email, filters.q)) &&
    (!filters.createdFrom ||
      lead.createdAt >= startOfDay(filters.createdFrom)) &&
    (!filters.createdTo || lead.createdAt < dayAfter(filters.createdTo))
  );
}
