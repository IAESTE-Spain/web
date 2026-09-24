import type {
  BroadcastFilters,
  BroadcastFiltersInput,
} from "@iaeste/validators/broadcast";
import type { LeadInterest, StudyYear } from "@iaeste/validators/lead";
import type { LeadStatus } from "@iaeste/validators/lead-admin";
import type { Locale } from "@iaeste/validators/locale";
import { leadInterests, studyYears } from "@iaeste/validators/lead";
import { leadStatuses } from "@iaeste/validators/lead-admin";
import { locales } from "@iaeste/validators/locale";

/**
 * The segment filters as the admin forms hold them: every field present,
 * lists for the multi-selects, plain strings for the text boxes. `city`
 * takes several cities separated by commas.
 *
 * The same values travel three ways: in the page URL (so a filtered table
 * can be bookmarked and the CSV export reuses it), as an API query string,
 * and as a broadcast's saved filters.
 */
export interface FilterValues {
  status: LeadStatus[];
  interest: LeadInterest[];
  studyYear: StudyYear[];
  locale: Locale[];
  city: string;
  university: string;
  degree: string;
  q: string;
  createdFrom: string;
  createdTo: string;
}

export type SearchParams = Record<string, string | string[] | undefined>;

export const emptyFilters: FilterValues = {
  status: [],
  interest: [],
  studyYear: [],
  locale: [],
  city: "",
  university: "",
  degree: "",
  q: "",
  createdFrom: "",
  createdTo: "",
};

const textKeys = ["city", "university", "degree", "q"] as const;
const dateKeys = ["createdFrom", "createdTo"] as const;
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const TEXT_MAX = 200;

function all(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

function first(value: string | string[] | undefined): string {
  return all(value)[0] ?? "";
}

function pick<T extends string>(
  value: string | string[] | undefined,
  allowed: readonly T[],
): T[] {
  const wanted = new Set(all(value));
  return allowed.filter((option) => wanted.has(option));
}

/** Splits the city box: "Zaragoza, Huesca" is two cities. */
export function splitCities(value: string): string[] {
  return [
    ...new Set(
      value
        .split(",")
        .map((city) => city.trim())
        .filter(Boolean),
    ),
  ];
}

/**
 * Reads filters from a URL's search params. Unknown values are dropped
 * rather than rejected: a hand-edited or outdated link still opens the page.
 */
export function parseFilters(params: SearchParams): FilterValues {
  const values: FilterValues = {
    ...emptyFilters,
    status: pick(params.status, leadStatuses),
    interest: pick(params.interest, leadInterests),
    studyYear: pick(params.studyYear, studyYears),
    locale: pick(params.locale, locales),
  };
  for (const key of textKeys) {
    values[key] = first(params[key]).trim().slice(0, TEXT_MAX);
  }
  for (const key of dateKeys) {
    const date = first(params[key]).trim();
    values[key] = isoDate.test(date) ? date : "";
  }
  return values;
}

/** Page number from the URL, 1 when missing or nonsense. */
export function parsePage(params: SearchParams): number {
  const page = Number.parseInt(first(params.page), 10);
  return Number.isFinite(page) && page >= 1 ? Math.min(page, 10_000) : 1;
}

export type QueryValues = Record<string, string | string[]>;

/**
 * Filters as query parameters, for the API and for admin URLs alike. Empty
 * fields are left out; lists become repeated keys.
 */
export function toQuery(values: FilterValues): QueryValues {
  const query: QueryValues = {};
  if (values.status.length) query.status = values.status;
  if (values.interest.length) query.interest = values.interest;
  if (values.studyYear.length) query.studyYear = values.studyYear;
  if (values.locale.length) query.locale = values.locale;
  const cities = splitCities(values.city);
  if (cities.length) query.city = cities;
  for (const key of ["university", "degree", "q", ...dateKeys] as const) {
    const value = values[key].trim();
    if (value) query[key] = value;
  }
  return query;
}

/** `?status=pending&city=Zaragoza&page=2`, or "" when there is nothing. */
export function toSearchString(
  values: FilterValues,
  extra: Record<string, string | number | undefined> = {},
): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(toQuery(values))) {
    for (const item of Array.isArray(value) ? value : [value]) {
      search.append(key, item);
    }
  }
  for (const [key, value] of Object.entries(extra)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  const text = search.toString();
  return text ? `?${text}` : "";
}

/** How many filters are set, for "3 filtros" labels. */
export function countActive(values: FilterValues): number {
  return Object.keys(toQuery(values)).length;
}

/** A broadcast's audience from the form. Status never applies. */
export function toBroadcastFilters(
  values: FilterValues,
): BroadcastFiltersInput {
  const { status: _ignored, ...query } = toQuery(values);
  return query;
}

/** A saved broadcast's filters, back into form values. */
export function fromBroadcastFilters(filters: BroadcastFilters): FilterValues {
  return {
    ...emptyFilters,
    interest: filters.interest ?? [],
    studyYear: filters.studyYear ?? [],
    locale: filters.locale ?? [],
    city: (filters.city ?? []).join(", "),
    university: filters.university ?? "",
    degree: filters.degree ?? "",
    q: filters.q ?? "",
    createdFrom: filters.createdFrom ?? "",
    createdTo: filters.createdTo ?? "",
  };
}
