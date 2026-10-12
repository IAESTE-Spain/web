import type { PageCopy } from "@iaeste/content-seed/committee-copy";
import type { ImageKey } from "@iaeste/content-seed/images";
import { sitePage } from "@iaeste/content-seed/committee-copy";
import { committeePages } from "@iaeste/content-seed/committee-pages";
import { committeeSites } from "@iaeste/content-seed/committee-sites";
import { IMAGES } from "@iaeste/content-seed/images";
import { deepMerge } from "@iaeste/content-seed/merge";

import type { CommitteePage, CommitteeSite, Locale } from "../types";
import { mapCommitteePage } from "../payload/sections";
import { mapCommitteeSite } from "../payload/sites";
import { seedCommittee, wireCommittee } from "./committees";
import { fixtureContext, wireImage } from "./media";

/**
 * Committee sites and committee pages as a freshly seeded CMS serves them:
 * the seed's copy (`@iaeste/content-seed`) through the same mappers the
 * Payload source uses.
 */
const UPDATED_AT = "2026-10-08";

/**
 * A page in `locale` as the CMS stores it. The images are named on the
 * Spanish copy only, and every language shares them.
 */
function storedPage(spanish: PageCopy, translated: PageCopy, locale: Locale) {
  const image = (key: ImageKey) => wireImage(IMAGES[key], locale);
  return deepMerge(sitePage(spanish, image), sitePage(translated, image));
}

/** Every committee's own pages, in `locale`, with the committee they belong to. */
export function committeePagesFor(
  locale: Locale,
): (CommitteePage & { committeeSlug: string })[] {
  return committeePages.flatMap((page, index) => {
    const id = `page-${page.committeeSlug}-${String(index + 1)}`;
    const wire = {
      id,
      title: page[locale].title,
      slug: page[locale].slug,
      committee: wireCommittee(seedCommittee(page.committeeSlug), locale),
      ...storedPage(page.es, page[locale], locale),
      updatedAt: UPDATED_AT,
    };
    const slugs = {
      id,
      slug: { es: page.es.slug, en: page.en.slug, ca: page.ca.slug },
    };
    const mapped = mapCommitteePage(
      wire,
      slugs,
      fixtureContext(locale),
      page.committeeSlug,
    );
    return mapped ? [{ ...mapped, committeeSlug: page.committeeSlug }] : [];
  });
}

/** Like the seed, a site's menu holds its committee's first two pages. */
export function committeeSitesFor(locale: Locale): CommitteeSite[] {
  return committeeSites.flatMap((site) => {
    const pages = committeePagesFor(locale).filter(
      (page) => page.committeeSlug === site.committeeSlug,
    );
    const mapped = mapCommitteeSite(
      {
        id: `site-${site.committeeSlug}`,
        committee: wireCommittee(seedCommittee(site.committeeSlug), locale),
        home: storedPage(site.es.home, site[locale].home, locale),
        about: storedPage(site.es.about, site[locale].about, locale),
        join: storedPage(site.es.join, site[locale].join, locale),
        menu: pages.slice(0, 2).map((page) => page.id),
        updatedAt: UPDATED_AT,
      },
      {
        ...fixtureContext(locale),
        pages: new Map(
          pages.map(({ id, title, slug }) => [id, { title, slug }]),
        ),
      },
    );
    return mapped ? [mapped] : [];
  });
}
