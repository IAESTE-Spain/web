import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { draftMode } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

import { env } from "@iaeste/env/web";
import { fontVariables } from "@iaeste/ui/lib/fonts";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import { Analytics } from "@/components/analytics/analytics";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { PreviewBar } from "@/components/preview/preview-bar";
import { routing } from "@/i18n/routing";
import { contentFor, loadSiteSettings, prerenderAtBuild } from "@/lib/content";
import { localizedPath } from "@/lib/routes";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { absoluteUrl, SITE_NAME, siteOrigin } from "@/lib/site";
import { SITE_AUTHOR } from "@/lib/site-author";
import { nationalSite, resolveSite } from "@/lib/sites/registry";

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
  const name = committee?.name ?? SITE_NAME;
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

  // The national office runs CoCon, so it is the organisation behind its site.
  const publisher = site.kind === "cocon" ? nationalSite : site;

  const [t, settings, draft] = await Promise.all([
    getTranslations({ locale, namespace: "Layout" }),
    loadSiteSettings(siteKey, locale),
    draftMode(),
  ]);

  // `data-scroll-behavior` tells the router to skip the smooth scroll when it
  // scrolls a new page to the top, so pages open at their hero, not mid-way.
  return (
    <html lang={locale} className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-sky text-navy shadow-lift fixed top-3 left-3 z-50 -translate-y-24 rounded-full px-5 py-3 font-bold transition-transform focus-visible:translate-y-0"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <CookieBanner
            title={settings.cookieBanner?.title}
            text={settings.cookieBanner?.text}
            privacyHref={absoluteUrl(localizedPath(locale, "/privacy"))}
          />
          {draft.isEnabled ? <PreviewBar locale={locale} /> : null}
          <SmoothScroll />
        </NextIntlClientProvider>
        <JsonLd
          data={[
            organizationJsonLd(settings, publisher),
            websiteJsonLd(publisher),
          ]}
        />
        {env.UMAMI_URL && env.UMAMI_WEBSITE_ID && !draft.isEnabled ? (
          <Analytics
            src={new URL("/script.js", env.UMAMI_URL).href}
            websiteId={env.UMAMI_WEBSITE_ID}
            tag={siteKey}
          />
        ) : null}
      </body>
    </html>
  );
}
