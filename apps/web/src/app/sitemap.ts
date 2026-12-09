import type { MetadataRoute } from "next";

import type { SiteKey } from "@iaeste/validators/site";
import { defaultLocale, locales } from "@iaeste/validators/locale";

import type { SiteEntry } from "@/lib/pages";
import { renderAtRequestTime } from "@/lib/content";
import { siteEntries } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";
import { publishedSiteForHeaders } from "@/lib/sites/request";

function toEntry(
  page: SiteEntry,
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

/**
 * Every page of the requesting site in every locale, each with its hreflang
 * alternates. Documents whose home is another site are left to that site's
 * sitemap.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await renderAtRequestTime();
  const site = await publishedSiteForHeaders();
  // The CoCon site repeats a page the national sitemap already lists.
  if (!site || site.kind === "cocon") return [];
  const pages = await Promise.all(
    locales.map((locale) => siteEntries(site.key, locale)),
  );
  return pages.flat().map((page) => toEntry(page, site.key));
}
