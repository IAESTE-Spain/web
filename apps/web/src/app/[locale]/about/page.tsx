import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { FactList } from "@/components/content/fact-list";
import { StaticPageView } from "@/components/sections/static-page";
import { content } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/about");
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const [page, home, t] = await Promise.all([
    content.getStaticPage("about", locale),
    content.getHomePage(locale),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  return (
    <StaticPageView page={page}>
      <FactList facts={home.facts} locale={locale} title={t("sources")} />
    </StaticPageView>
  );
}
