import { notFound, redirect } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";

import type { CommitteeRef, DetailCollection } from "@/lib/content";
import { permanentRedirect } from "@/i18n/navigation";
import { findTranslatedSlug, siteContent } from "@/lib/content";
import { currentSiteKey } from "@/lib/sites/current";
import { crossSiteUrl } from "@/lib/sites/links";

const ROUTES = {
  experiences: "/experiences/[slug]",
  blog: "/blog/[slug]",
  events: "/events/[slug]",
  pages: "/[slug]",
} as const;

/**
 * Loads a detail document. A document whose home is another site (a
 * committee's event listed nationally) redirects there; the redirect is
 * temporary because the national office can switch a committee's site off.
 * Committee pages only ever exist on their own site. When the slug belongs
 * to another locale (the language switcher keeps the slug), redirects to the
 * translated URL; when nothing matches, renders the 404 page.
 */
export async function loadDetail<
  T extends { slug: string; committee?: CommitteeRef },
>(
  collection: DetailCollection,
  locale: Locale,
  slug: string,
  load: (locale: Locale, slug: string) => Promise<T | null>,
): Promise<T> {
  const doc = await load(locale, slug);
  if (doc && collection !== "pages") {
    const [site, liveSites] = await Promise.all([
      currentSiteKey(),
      siteContent().then((content) => content.listCommitteeSites()),
    ]);
    const home = crossSiteUrl(doc, ROUTES[collection], locale, site, liveSites);
    if (home) redirect(home);
  }
  // The CMS finds a document by its Spanish slug too, in any language.
  const translated =
    doc?.slug ?? (await findTranslatedSlug(collection, locale, slug));
  if (translated && translated !== slug) {
    permanentRedirect({
      href: { pathname: ROUTES[collection], params: { slug: translated } },
      locale,
    });
  }
  if (!doc) notFound();
  return doc;
}
