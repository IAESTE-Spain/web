import type { MetadataRoute } from "next";

import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";
import { defaultLocale, locales } from "@iaeste/validators/locale";
import { isCommitteeSite } from "@iaeste/validators/site";

import type { ResolvedPage } from "@/lib/pages";
import { contentFor, renderAtRequestTime } from "@/lib/content";
import { resolvePage } from "@/lib/pages";
import { localizedPath, matchPath, staticRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { publishedSiteForHeaders } from "@/lib/sites/request";
import { isNationalOnly } from "@/lib/sites/routes";

function toEntry(
  page: ResolvedPage,
  site: SiteKey,
): MetadataRoute.Sitemap[number] {
  const languages: Record<string, string> = {};
  for (const [locale, path] of Object.entries(page.alternates)) {
    languages[locale] = absoluteUrl(path, site);
  }
  const fallback = page.alternates[defaultLocale];
  if (fallback) languages["x-default"] = absoluteUrl(fallback, site);

  return {
    url: absoluteUrl(page.path, site),
    lastModified: page.updatedAt,
    alternates: { languages },
  };
}

async function pathsFor(site: SiteKey, locale: Locale): Promise<string[]> {
  const content = contentFor(site);
  const [experiences, posts, events, pages] = await Promise.all([
    content.listExperiences(locale),
    content.listPosts(locale),
    content.listEvents(locale),
    content.listCommitteePages(locale),
  ]);
  const committee = isCommitteeSite(site);
  return [
    ...staticRoutes
      .filter((route) => !committee || !isNationalOnly(route))
      .map((route) => localizedPath(locale, route)),
    ...experiences.map((doc) =>
      localizedPath(locale, "/experiences/[slug]", { slug: doc.slug }),
    ),
    ...posts.map((doc) =>
      localizedPath(locale, "/blog/[slug]", { slug: doc.slug }),
    ),
    ...events.map((doc) =>
      localizedPath(locale, "/events/[slug]", { slug: doc.slug }),
    ),
    ...pages.map((doc) => localizedPath(locale, "/[slug]", { slug: doc.slug })),
  ];
}

/**
 * Every page of the requesting site in every locale, each with its hreflang
 * alternates. Documents whose home is another site are left to that site's
 * sitemap.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await renderAtRequestTime();
  const site = await publishedSiteForHeaders();
  if (!site) return [];
  const paths = (
    await Promise.all(locales.map((locale) => pathsFor(site.key, locale)))
  ).flat();
  const pages = await Promise.all(
    paths.map((path) => {
      const match = matchPath(path);
      return match ? resolvePage(match, site.key) : Promise.resolve(null);
    }),
  );
  return pages
    .filter((page) => page !== null)
    .filter((page) => page.home === site.key)
    .map((page) => toEntry(page, site.key));
}
