import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { SmartLink } from "@/components/content/smart-link";
import { CommitteeFinder } from "@/components/finder/committee-finder";
import { NetworkMap } from "@/components/home/network-map";
import { LeadSection } from "@/components/leads/lead-section";
import { Actions } from "@/components/sections/actions";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { PageSections } from "@/components/sections/page-sections";
import { content } from "@/lib/content";
import { committeeRegions, finderQuery } from "@/lib/finder";
import { generatePageMetadata } from "@/lib/seo/metadata";

// Reads `searchParams`, so it renders per request. The CMS reads it makes are
// still served from the data cache.
export const dynamic = "force-dynamic";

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
 * the right, then the page's own sections and the lead form for cities
 * without a committee. `?q=` and `?region=` filter the list on the server,
 * and `?city=` prefills the form, so the page works without JavaScript.
 */
export default async function CommitteesPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const query = await searchParams;
  const [page, home, committees, t] = await Promise.all([
    content.getStaticPage("committees", locale),
    content.getHomePage(locale),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);
  const city = Array.isArray(query.city) ? query.city[0] : query.city;

  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        image={page.heroImage}
        size="compact"
      >
        {page.cta ? (
          <Actions>
            <Button asChild size="lg">
              <SmartLink href={page.cta.href}>
                {page.cta.label}
                <ArrowRightIcon />
              </SmartLink>
            </Button>
          </Actions>
        ) : null}
      </PageHero>
      <Container className="py-section">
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
      </Container>
      <PageSections sections={page.sections} />
      <LeadSection
        title={t("Finder.formTitle")}
        lead={t("Finder.formLead")}
        image={home.cta?.image}
        committees={committees}
        initialCity={city?.slice(0, 120)}
        locale={locale}
      />
    </>
  );
}
