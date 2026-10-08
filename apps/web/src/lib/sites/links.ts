import type { SiteKey } from "@iaeste/validators/site";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import type { CommitteeRef } from "@/lib/content/types";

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
