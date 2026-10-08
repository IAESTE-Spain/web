import type { SiteKey } from "@iaeste/validators/site";
import { isCommitteeSite, NATIONAL_SITE } from "@iaeste/validators/site";

export interface NationalSite {
  kind: "national";
  key: typeof NATIONAL_SITE;
}

export interface CommitteeSite {
  kind: "committee";
  /** The committee slug, which is also the subdomain. */
  key: SiteKey;
}

export type Site = NationalSite | CommitteeSite;

export const nationalSite: NationalSite = {
  kind: "national",
  key: NATIONAL_SITE,
};

/**
 * The site behind a key, or null when no such site is published. Committee
 * sites are not served yet, so every committee key resolves to null.
 */
export function resolveSite(key: SiteKey): Promise<Site | null> {
  return Promise.resolve(isCommitteeSite(key) ? null : nationalSite);
}
