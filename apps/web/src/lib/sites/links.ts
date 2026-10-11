import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import type { CommitteeRef } from "@/lib/content/types";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

export type DetailRoute =
  "/blog/[slug]" | "/events/[slug]" | "/experiences/[slug]";

/**
 * Every document has one home, where its URL is canonical: the site of the
 * committee that owns it while that site is published, otherwise the
 * national site. The other site may list it, but links to its home, and its
 * detail page there redirects home.
 */
export function homeSiteOf(
  doc: { committee?: CommitteeRef },
  liveSites: readonly SiteKey[],
): SiteKey {
  const slug = doc.committee?.slug;
  return slug && liveSites.includes(slug) ? slug : NATIONAL_SITE;
}

/**
 * The absolute URL of a document whose home is another site, for links
 * that leave the current one; null when it lives on `current`. A committee's
 * documents stay on its own host even before its site is published, so a
 * preview there keeps its links and Draft Mode.
 */
export function crossSiteUrl(
  doc: { slug: string; committee?: CommitteeRef },
  route: DetailRoute,
  locale: Locale,
  current: SiteKey,
  liveSites: readonly SiteKey[],
): string | null {
  if (doc.committee?.slug === current) return null;
  const home = homeSiteOf(doc, liveSites);
  if (home === current) return null;
  return absoluteUrl(localizedPath(locale, route, { slug: doc.slug }), home);
}
