import type { SiteKey } from "@iaeste/validators/site";
import { defaultLocale } from "@iaeste/validators/locale";
import { isCommitteeSite, NATIONAL_SITE } from "@iaeste/validators/site";

import { contentFor } from "@/lib/content";

export interface NationalSite {
  kind: "national";
  key: typeof NATIONAL_SITE;
}

export interface CommitteeSite {
  kind: "committee";
  /** The committee slug, which is also the subdomain. */
  key: SiteKey;
  /** The committee's name, e.g. «IAESTE LC Lleida». */
  name: string;
}

export type Site = NationalSite | CommitteeSite;

export const nationalSite: NationalSite = {
  kind: "national",
  key: NATIONAL_SITE,
};

/**
 * The site behind a key, or null when no such site is published. A
 * committee's site exists once the national office has switched it on and
 * published it, or while its draft is being previewed.
 */
export async function resolveSite(key: SiteKey): Promise<Site | null> {
  if (!isCommitteeSite(key)) return nationalSite;
  const site = await contentFor(key).getCommitteeSite(defaultLocale);
  return site ? { kind: "committee", key, name: site.committee.name } : null;
}
