import type { Committee } from "./content/types";
import { normalize } from "./text";

export interface FinderQuery {
  /** Free text: a city, a university or a committee name. */
  q?: string;
  /** An autonomous community, exactly as committees spell it. */
  region?: string;
}

/** Reads the finder's query from the page's search params. */
export function finderQuery(
  params: Record<string, string | string[] | undefined>,
): FinderQuery {
  const first = (value: string | string[] | undefined) => {
    const trimmed = (Array.isArray(value) ? value[0] : value)
      ?.trim()
      .slice(0, 120);
    return trimmed === "" ? undefined : trimmed;
  };
  return { q: first(params.q), region: first(params.region) };
}

/**
 * Committees matching a query. Every word of `q` must appear, ignoring case
 * and accents, in the committee's city, name, region or one of its
 * universities, so "poli valencia" finds the Universitat Politècnica de
 * València.
 */
export function filterCommittees(
  committees: readonly Committee[],
  { q, region }: FinderQuery,
): Committee[] {
  const words = normalize(q ?? "")
    .split(/\s+/)
    .filter(Boolean);
  return committees.filter((committee) => {
    if (region && committee.region !== region) return false;
    if (words.length === 0) return true;
    const haystack = normalize(
      [
        committee.city,
        committee.name,
        committee.region,
        ...committee.universities,
      ].join(" "),
    );
    return words.every((word) => haystack.includes(word));
  });
}

/** The regions that have at least one committee, in alphabetical order. */
export function committeeRegions(
  committees: readonly Committee[],
  locale: string,
): string[] {
  return [...new Set(committees.map((committee) => committee.region))].sort(
    (a, b) => a.localeCompare(b, locale),
  );
}
