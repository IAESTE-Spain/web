import type { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import type { AppPathname } from "@/i18n/routing";
import type { ResolvedPage } from "@/lib/pages";
import type { RouteParams } from "@/lib/routes";
import { resolvePage } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";
import { currentSiteKey } from "@/lib/sites/current";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

const OG_LOCALE: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  ca: "ca_ES",
};

/** A short, stable hash so a changed page gets a new image URL. */
function hash(input: string): string {
  let value = 5381;
  for (let index = 0; index < input.length; index++) {
    value = (value * 33) ^ input.charCodeAt(index);
  }
  return (value >>> 0).toString(36);
}

/** Root-relative URL of a page's Open Graph image. */
export function ogImagePath(page: ResolvedPage): string {
  const version = hash(
    [page.title, page.eyebrow, page.image?.url ?? "", page.updatedAt].join("|"),
  );
  return `/og${page.path}?v=${version}`;
}

/** Root-relative URL of a page's markdown version. */
export function markdownPath(page: ResolvedPage): string {
  return `${page.path}.md`;
}

/** Full metadata for a resolved page: canonical, hreflang, OG and Twitter. */
export function metadataFor(page: ResolvedPage): Metadata {
  const { locale } = page.match;
  const languages: Record<string, string> = { ...page.alternates };
  const fallback = page.alternates[defaultLocale];
  if (fallback) languages["x-default"] = fallback;

  const image = {
    url: ogImagePath(page),
    ...OG_IMAGE_SIZE,
    type: "image/jpeg",
    alt: page.title,
  };
  const isArticle = page.kind === "post" || page.kind === "experience";
  // A page whose home is another site points search engines there. Listed
  // documents also redirect to it; the CoCon site's page does not.
  const canonical =
    page.home === page.site
      ? page.path
      : absoluteUrl(page.homePath ?? page.path, page.home);

  return {
    // Absolute because the layout's template skips the page next to it, `/`.
    title: {
      absolute:
        page.kind === "home"
          ? `${page.siteName} · ${page.title}`
          : `${page.title} · ${page.siteName}`,
    },
    description: page.description,
    alternates: {
      canonical,
      languages,
      types: { "text/markdown": markdownPath(page) },
    },
    openGraph: {
      type: isArticle ? "article" : "website",
      url: page.path,
      siteName: page.siteName,
      locale: OG_LOCALE[locale],
      alternateLocale: Object.keys(page.alternates)
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other as Locale]),
      title: page.title,
      description: page.description,
      images: [image],
      ...(isArticle && page.publishedAt
        ? { publishedTime: page.publishedAt, modifiedTime: page.updatedAt }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: "@iaeste_spain",
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}

/**
 * `generateMetadata` for a route. Calls `notFound()` when the content does
 * not exist, so metadata and page agree. The locale is checked too: a
 * request such as `/favicon.ico` reaches `[locale]` without going through
 * the proxy.
 */
export async function generatePageMetadata(
  locale: Locale,
  route: AppPathname,
  params: RouteParams = {},
): Promise<Metadata> {
  if (!isLocale(locale)) notFound();
  const page = await resolvePage(
    { locale, route, params },
    await currentSiteKey(),
  );
  if (!page) notFound();
  return metadataFor(page);
}
