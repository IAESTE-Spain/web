import { COCON_SITE, NATIONAL_SITE, siteOrigin } from "@iaeste/validators/site";

/**
 * Which host a preview link opens on. Draft Mode is a cookie, and cookies
 * belong to one host, so a document shown on a committee's own site has to
 * be previewed on that site's host, not on the national one.
 */

type Id = number | string;

/** The committee a document belongs to, from its `committee` field. */
export function committeeIdOf(doc: { committee?: unknown }): Id | null {
  const committee = doc.committee;
  if (typeof committee === "number" || typeof committee === "string") {
    return committee;
  }
  if (committee && typeof committee === "object" && "id" in committee) {
    const { id } = committee;
    if (typeof id === "number" || typeof id === "string") return id;
  }
  return null;
}

export interface CommitteeSiteState {
  /** The committee's slug, which is also its subdomain. */
  slug: string;
  /** Whether the national office has switched the site on. */
  enabled: boolean;
}

/**
 * The committee's own origin while its site is switched on, otherwise the
 * national origin. Never has a trailing slash.
 */
export function previewOrigin(
  site: CommitteeSiteState | null,
  nationalOrigin: string,
): string {
  return siteOrigin(site?.enabled ? site.slug : NATIONAL_SITE, nationalOrigin);
}

/** CoCon's own origin for its page, the national origin for other globals. */
export function globalPreviewOrigin(
  global: string,
  nationalOrigin: string,
): string {
  return siteOrigin(
    global === "cocon" ? COCON_SITE : NATIONAL_SITE,
    nationalOrigin,
  );
}
