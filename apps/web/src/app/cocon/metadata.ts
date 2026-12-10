import type { Metadata } from "next";

import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, locales } from "@iaeste/validators/locale";

import { markdownPath } from "@/lib/markdown/negotiate";
import { OG_IMAGE_SIZE, OG_LOCALE, ogImageVersion } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site";
import { coconSummary } from "./content";

/**
 * Metadata for a CoCon page. Every page shares the home's social card; only
 * the home has a markdown version.
 */
export async function coconMetadata(
  locale: Locale,
  page?: {
    title: string;
    description?: string;
    alternates: Record<Locale, string>;
  },
): Promise<Metadata> {
  const summary = await coconSummary(locale);
  const title = page ? `${page.title} · ${summary.title}` : summary.title;
  const description = page?.description ?? summary.description;
  const alternates = page?.alternates ?? summary.alternates;
  const path = alternates[locale];
  const card = {
    url: `/cocon/og/${locale}.jpg?v=${ogImageVersion(summary.title, summary.image?.url ?? "", summary.updatedAt)}`,
    ...OG_IMAGE_SIZE,
    type: "image/jpeg",
    alt: summary.title,
  };

  return {
    title: `${title} · ${SITE_NAME}`,
    description,
    alternates: {
      canonical: path,
      languages: { ...alternates, "x-default": alternates[defaultLocale] },
      ...(page ? {} : { types: { "text/markdown": markdownPath(path) } }),
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other]),
      title,
      description,
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      site: "@iaeste_spain",
      title,
      description,
      images: [card],
    },
  };
}
