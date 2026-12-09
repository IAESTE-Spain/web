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

export const OG_LOCALE: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  ca: "ca_ES",
};

/**
 * Raise when the card's design changes: cards are cached as immutable, so
 * only a new URL makes browsers and social networks fetch the new one.
 */
const OG_CARD_REVISION = "2";

function hash(input: string): string {
  let value = 5381;
  for (let index = 0; index < input.length; index++) {
    value = (value * 33) ^ input.charCodeAt(index);
  }
  return (value >>> 0).toString(36);
}

/** A short, stable version for a card's URL, new when its content changes. */
export function ogImageVersion(...content: string[]): string {
  return hash([OG_CARD_REVISION, ...content].join("|"));
}

/** Root-relative URL of a page's Open Graph image. */
export function ogImagePath(page: ResolvedPage): string {
  const version = ogImageVersion(
    page.title,
    page.eyebrow,
    page.image?.url ?? "",
    page.updatedAt,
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
  // A document listed on a site that is not its home points search engines
  // at its home; the page itself redirects there.
  const canonical =
    page.home === page.site ? page.path : absoluteUrl(page.path, page.home);

  return {
    title:
      page.kind === "home"
        ? { absolute: `${page.siteName} · ${page.title}` }
        : page.title,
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
