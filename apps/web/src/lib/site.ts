import type { SiteKey } from "@iaeste/validators/site";
import { env } from "@iaeste/env/web";
import { NATIONAL_SITE, siteOrigin as originOf } from "@iaeste/validators/site";

/**
 * The origin a site is served from, without a trailing slash:
 * `https://iaeste.es`, or `https://lleida.iaeste.es` for a committee.
 */
export function siteOrigin(site: SiteKey = NATIONAL_SITE): string {
  return originOf(site, env.WEB_PUBLIC_URL);
}

/** An absolute URL on a site's origin. */
export function absoluteUrl(
  path: string,
  site: SiteKey = NATIONAL_SITE,
): string {
  return new URL(path, `${siteOrigin(site)}/`).toString();
}

export const SITE_NAME = "IAESTE Spain";
