import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { FactList } from "@/components/content/fact-list";
import { StaticPageView } from "@/components/sections/static-page";
import { TeamSection } from "@/components/sections/team-section";
import { siteContent } from "@/lib/content";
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
  const content = await siteContent();
  const { locale } = await params;
  const [page, home, team, t] = await Promise.all([
    content.getStaticPage("about", locale),
    content.getHomePage(locale),
    content.listTeam(locale),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  return (
    <StaticPageView page={page} locale={locale}>
      {page.facts?.length || home.facts.length === 0 ? null : (
        <FactList facts={home.facts} locale={locale} title={t("figures")} />
      )}
      <TeamSection
        title={page.team?.title ?? t("team")}
        lead={page.team?.lead}
        members={team}
      />
    </StaticPageView>
  );
}
