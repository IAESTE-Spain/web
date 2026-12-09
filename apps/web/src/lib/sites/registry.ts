import type { SiteKey } from "@iaeste/validators/site";
import { defaultLocale } from "@iaeste/validators/locale";
import {
  COCON_SITE,
  isCommitteeSite,
  NATIONAL_SITE,
} from "@iaeste/validators/site";

import type { CommitteeLogo } from "@/lib/content";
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
  logo?: CommitteeLogo;
}

/** The CoCon event's site: the national site's CoCon page on its own host. */
export interface CoconSite {
  kind: "cocon";
  key: typeof COCON_SITE;
}

export type Site = NationalSite | CommitteeSite | CoconSite;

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
  if (key === COCON_SITE) return { kind: "cocon", key: COCON_SITE };
  if (!isCommitteeSite(key)) return nationalSite;
  const site = await contentFor(key).getCommitteeSite(defaultLocale);
  if (!site) return null;
  const { name, logo } = site.committee;
  return { kind: "committee", key, name, ...(logo ? { logo } : {}) };
}
