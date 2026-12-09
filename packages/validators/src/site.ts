import { isLocale } from "./locale";

/**
 * Which site a request is for. The national site lives on the root host
 * (`iaeste.es`, also `www.`); each local committee with a site of its own
 * lives on a subdomain named after its committee slug (`lleida.iaeste.es`),
 * and the CoCon event on `cocon.iaeste.es`.
 * Pure and free of dependencies: the web proxy, its route handlers and the
 * CMS preview links share it.
 */

export const NATIONAL_SITE = "national";

/** The CoCon event's one-page site; also its subdomain. */
export const COCON_SITE = "cocon";

/** `national`, `cocon` or a committee slug. */
export type SiteKey = string;

const COMMITTEE_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/** Lower-cased host name without the port. */
function hostname(host: string): string {
  return host.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
}

/** The national host without `www.`, which committee hosts hang off. */
function rootHost(nationalOrigin: string): string {
  return new URL(nationalOrigin).hostname.toLowerCase().replace(/^www\./, "");
}

/** Whether a site key names a local committee's site. */
export function isCommitteeSite(site: SiteKey): boolean {
  return site !== NATIONAL_SITE && site !== COCON_SITE;
}

/**
 * The site for a `Host` header, given the national origin. Hosts that are
 * not the root or one label below it (an IP, `localhost`, a container name
 * used by health checks) are the national site.
 */
export function siteKeyFromHost(
  host: string | null | undefined,
  nationalOrigin: string,
): SiteKey {
  if (!host) return NATIONAL_SITE;
  const root = rootHost(nationalOrigin);
  const name = hostname(host);
  if (name === root || name === `www.${root}`) return NATIONAL_SITE;
  if (!name.endsWith(`.${root}`)) return NATIONAL_SITE;

  const label = name.slice(0, -(root.length + 1));
  // A site segment named like a locale would be read as the locale.
  if (label === "www" || label === NATIONAL_SITE || isLocale(label)) {
    return NATIONAL_SITE;
  }
  return COMMITTEE_LABEL.test(label) ? label : NATIONAL_SITE;
}

/**
 * The origin a site is served from, without a trailing slash:
 * `https://iaeste.es` for the national site, `https://lleida.iaeste.es` for
 * a committee or the event. Scheme and port follow the national origin.
 */
export function siteOrigin(site: SiteKey, nationalOrigin: string): string {
  const url = new URL(nationalOrigin);
  if (site !== NATIONAL_SITE)
    url.hostname = `${site}.${rootHost(nationalOrigin)}`;
  return url.origin;
}
