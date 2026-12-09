import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { NATIONAL_SITE } from "@iaeste/validators/site";

import { SiteShell } from "@/components/layout/site-shell";
import { routing } from "@/i18n/routing";
import { loadSiteSettings, prerenderAtBuild } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";
import { SITE_AUTHOR } from "@/lib/site-author";
import { nationalSite } from "@/lib/sites/registry";
import { CoconFooter } from "../_components/footer";
import { CoconHeader } from "../_components/header";
import { COCON_SITE, coconUrl } from "../site";

import "../../globals.css";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return prerenderAtBuild()
    ? routing.locales.map((locale) => ({ locale }))
    : [];
}

export const viewport: Viewport = {
  themeColor: "#071b29",
  colorScheme: "light",
};

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(coconUrl()),
    applicationName: SITE_NAME,
    creator: SITE_AUTHOR.name,
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export default async function CoconLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const settings = await loadSiteSettings(NATIONAL_SITE, locale);

  return (
    <SiteShell
      locale={locale}
      settings={settings}
      // The national office runs CoCon.
      publisher={nationalSite}
      tag={COCON_SITE}
      header={<CoconHeader locale={locale} />}
      footer={<CoconFooter locale={locale} settings={settings} />}
    >
      {children}
    </SiteShell>
  );
}
