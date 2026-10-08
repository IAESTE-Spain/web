import type { CommitteeRef, ContentSource, Locale } from "@/lib/content";
import type { DetailRoute } from "@/lib/sites/links";
import { currentSiteKey } from "@/lib/sites/current";
import { crossSiteUrl } from "@/lib/sites/links";

export interface Provenance {
  /** The document's URL on the site it belongs to, when that is another one. */
  away: string | null;
  /** The committee to name next to it, when it is not the current site's. */
  committee?: string;
}

/**
 * For lists that may show documents from several committees: where each
 * document links to and which committee it is labelled with. Reads the
 * published committee sites once per list.
 */
export async function provenanceFor(
  content: ContentSource,
  route: DetailRoute,
  locale: Locale,
): Promise<(doc: { slug: string; committee?: CommitteeRef }) => Provenance> {
  const [site, liveSites] = await Promise.all([
    currentSiteKey(),
    content.listCommitteeSites(),
  ]);
  return (doc) => ({
    away: crossSiteUrl(doc, route, locale, site, liveSites),
    committee:
      doc.committee && doc.committee.slug !== site
        ? doc.committee.name
        : undefined,
  });
}
