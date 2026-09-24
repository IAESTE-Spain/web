import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { CommitteeFinder } from "@/components/finder/committee-finder";
import { NetworkMap } from "@/components/home/network-map";
import { LeadSection } from "@/components/leads/lead-section";
import { PageHero } from "@/components/sections/page-hero";
import { content } from "@/lib/content";
import { committeeRegions, finderQuery } from "@/lib/finder";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: Omit<PageProps, "searchParams">): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/committees");
}

/**
 * The committee finder: search and list on the left, the interactive map on
 * the right, and the lead form for cities without a committee.
 */
export default async function CommitteesPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const query = await searchParams;
  const [page, committees, t] = await Promise.all([
    content.getStaticPage("committees", locale),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);
  const city = Array.isArray(query.city) ? query.city[0] : query.city;

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <div className="max-w-page px-gutter py-section mx-auto">
        <CommitteeFinder
          committees={committees}
          regions={committeeRegions(committees, locale)}
          initialQuery={finderQuery(query)}
          staticMap={
            <NetworkMap
              committees={committees}
              label={t("Home.networkMapLabel")}
              legend={{
                committee: t("Home.legendCommittee"),
                city: t("Home.legendCity"),
                canaries: t("Home.legendCanaries"),
                credit: t("Home.mapCredit"),
              }}
            />
          }
        />
      </div>
      <LeadSection
        title={t("Finder.formTitle")}
        lead={t("Finder.formLead")}
        committees={committees}
        initialCity={city?.slice(0, 120)}
        locale={locale}
      />
    </>
  );
}
