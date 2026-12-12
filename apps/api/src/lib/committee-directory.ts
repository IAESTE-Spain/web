import { z } from "zod";

import { nameKey, universityKeys } from "@iaeste/validators/lead-admin";

import type { Logger } from "./logger";

/** A local committee as lead routing needs it. */
export interface CommitteeContact {
  slug: string;
  /** Where its leads go. Null when the committee has not set one. */
  email: string | null;
}

/** Which local committee, if any, covers a university. */
export interface CommitteeDirectory {
  forUniversity(name: string): Promise<CommitteeContact | null>;
  /** The active committee with this slug, if any. */
  forSlug(slug: string): Promise<CommitteeContact | null>;
}

/** How long the committee list is reused before the CMS is asked again. */
export const COMMITTEE_CACHE_MS = 5 * 60 * 1000;
/**
 * After a failed read with nothing cached, leads skip the CMS for this long,
 * so a CMS that hangs costs one lead the fetch timeout, not every lead.
 */
export const COMMITTEE_RETRY_MS = 30 * 1000;
const FETCH_TIMEOUT_MS = 5_000;

const committeesSchema = z.object({
  docs: z.array(
    z.object({
      slug: z.string(),
      // An empty or malformed address counts as none: the lead then goes to
      // the national inbox instead of nowhere.
      email: z.email().nullish().catch(null),
      universities: z
        .array(z.object({ name: z.string(), shortName: z.string().nullish() }))
        .nullish(),
    }),
  ),
});
type Committee = z.output<typeof committeesSchema>["docs"][number];

export interface CommitteeDirectoryOptions {
  /** The CMS on the internal network. Committees are public there. */
  cmsUrl: string;
  logger: Logger;
  now?: () => Date;
  fetch?: typeof fetch;
}

/**
 * Reads the active committees from the CMS and matches a university by name
 * or short name, ignoring case and accents. A university that several
 * committees list belongs to none of them, and is logged. When the CMS cannot
 * be read, the failure is logged and the last list read is used; with no list
 * yet, the lead is treated as having no committee, so it still reaches the
 * national inbox.
 */
export function createCommitteeDirectory({
  cmsUrl,
  logger,
  now = () => new Date(),
  fetch: fetchFn = fetch,
}: CommitteeDirectoryOptions): CommitteeDirectory {
  const url = new URL(
    "api/committees",
    cmsUrl.endsWith("/") ? cmsUrl : `${cmsUrl}/`,
  );
  url.search = new URLSearchParams({
    "where[active][equals]": "true",
    depth: "0",
    limit: "100",
    "select[slug]": "true",
    "select[email]": "true",
    "select[universities]": "true",
  }).toString();

  let cache: { at: number; committees: Committee[] } | undefined;
  let failedAt = -Infinity;

  async function committees(): Promise<Committee[] | null> {
    const at = now().getTime();
    if (cache && at - cache.at < COMMITTEE_CACHE_MS) return cache.committees;
    if (!cache && at - failedAt < COMMITTEE_RETRY_MS) return null;
    try {
      const response = await fetchFn(url, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`CMS answered ${response.status}`);
      const { docs } = committeesSchema.parse(await response.json());
      cache = { at, committees: docs };
      return docs;
    } catch (error) {
      logger.error("committees could not be read from the CMS", {
        error,
        usingStaleList: Boolean(cache),
      });
      if (cache) {
        cache.at = at;
        return cache.committees;
      }
      failedAt = at;
      return null;
    }
  }

  return {
    async forUniversity(name) {
      const key = nameKey(name);
      if (!key) return null;
      const matches = ((await committees()) ?? []).filter((committee) =>
        committee.universities?.some((university) =>
          universityKeys(university).includes(key),
        ),
      );
      if (matches.length > 1) {
        logger.warn("university is listed by several committees", {
          university: name,
          committees: matches.map(({ slug }) => slug),
        });
        return null;
      }
      const [match] = matches;
      return match ? { slug: match.slug, email: match.email ?? null } : null;
    },
    async forSlug(slug) {
      const match = ((await committees()) ?? []).find(
        (committee) => committee.slug === slug,
      );
      return match ? { slug: match.slug, email: match.email ?? null } : null;
    },
  };
}
