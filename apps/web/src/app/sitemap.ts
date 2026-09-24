import type { MetadataRoute } from "next";

import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, locales } from "@iaeste/validators/locale";

import type { ResolvedPage } from "@/lib/pages";
import { content, renderAtRequestTime } from "@/lib/content";
import { resolvePage } from "@/lib/pages";
import { localizedPath, matchPath, staticRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

function toEntry(page: ResolvedPage): MetadataRoute.Sitemap[number] {
  const languages: Record<string, string> = {};
  for (const [locale, path] of Object.entries(page.alternates)) {
    languages[locale] = absoluteUrl(path);
  }
  const fallback = page.alternates[defaultLocale];
  if (fallback) languages["x-default"] = absoluteUrl(fallback);

  return {
    url: absoluteUrl(page.path),
    lastModified: page.updatedAt,
    alternates: { languages },
  };
}

async function pathsFor(locale: Locale): Promise<string[]> {
  const [experiences, posts, events] = await Promise.all([
    content.listExperiences(locale),
    content.listPosts(locale),
    content.listEvents(locale),
  ]);
  return [
    ...staticRoutes.map((route) => localizedPath(locale, route)),
    ...experiences.map((doc) =>
      localizedPath(locale, "/experiences/[slug]", { slug: doc.slug }),
    ),
    ...posts.map((doc) =>
      localizedPath(locale, "/blog/[slug]", { slug: doc.slug }),
    ),
    ...events.map((doc) =>
      localizedPath(locale, "/events/[slug]", { slug: doc.slug }),
    ),
  ];
}

/** Every page in every locale, each with its hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await renderAtRequestTime();
  const paths = (await Promise.all(locales.map(pathsFor))).flat();
  const pages = await Promise.all(
    paths.map((path) => {
      const match = matchPath(path);
      return match ? resolvePage(match) : Promise.resolve(null);
    }),
  );
  return pages.filter((page) => page !== null).map(toEntry);
}
