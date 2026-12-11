import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound, redirect } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { NATIONAL_SITE } from "@iaeste/validators/site";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SiteShell } from "@/components/layout/site-shell";
import { routing } from "@/i18n/routing";
import { contentFor, loadSiteSettings, prerenderAtBuild } from "@/lib/content";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl, siteOrigin } from "@/lib/site";
import { SITE_AUTHOR } from "@/lib/site-author";
import { SITE_NAMES } from "@/lib/site-name";
import { resolveSite } from "@/lib/sites/registry";

import "../../globals.css";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ site: string; locale: string }>;
}

/**
 * With fixture content every page is rendered at build time. With the CMS,
 * which the build cannot rely on, pages render on their first request and
 * are then served from the cache until the CMS revalidates their tags.
 */
export async function generateStaticParams() {
  if (!prerenderAtBuild()) return [];
  const committees = await contentFor(NATIONAL_SITE).listCommitteeSites();
  return [NATIONAL_SITE, ...committees].flatMap((site) =>
    routing.locales.map((locale) => ({ site, locale })),
  );
}

export const viewport: Viewport = {
  themeColor: "#071b29",
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: Omit<LocaleLayoutProps, "children">): Promise<Metadata> {
  const { site: siteKey, locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const [t, site] = await Promise.all([
    getTranslations({ locale, namespace: "Metadata" }),
    resolveSite(siteKey),
  ]);
  const committee = site?.kind === "committee" ? site : null;
  const name = committee?.name ?? SITE_NAMES[locale];
  // A committee's mark replaces the national icons in `app/`.
  const icon = committee?.logo?.icon?.url;

  return {
    metadataBase: new URL(siteOrigin(siteKey)),
    title: { default: name, template: `%s · ${name}` },
    description: t("description"),
    applicationName: name,
    creator: SITE_AUTHOR.name,
    formatDetection: { telephone: false, address: false, email: false },
    ...(icon ? { icons: { icon, apple: icon } } : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { site: siteKey, locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // A root layout cannot render its own not-found page, and a committee host
  // without a published site is better served by the committee finder.
  const site = await resolveSite(siteKey);
  if (!site) redirect(absoluteUrl(localizedPath(locale, "/committees")));

  return (
    <SiteShell
      locale={locale}
      settings={await loadSiteSettings(siteKey, locale)}
      publisher={site}
      tag={siteKey}
      header={<Header />}
      footer={<Footer locale={locale} />}
    >
      {children}
    </SiteShell>
  );
}
