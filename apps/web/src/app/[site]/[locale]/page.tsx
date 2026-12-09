import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { isLocale } from "@iaeste/validators/locale";
import { COCON_SITE } from "@iaeste/validators/site";

import { CoConPage } from "@/components/cocon/cocon-page";
import { SectionList } from "@/components/committee/sections";
import { FactList } from "@/components/content/fact-list";
import { Audiences } from "@/components/home/audiences";
import { Exchange } from "@/components/home/exchange";
import { ExperiencesRail } from "@/components/home/experiences-rail";
import { HomeHero } from "@/components/home/hero";
import { Network } from "@/components/home/network";
import { NextEvent } from "@/components/home/next-event";
import { CtaBand } from "@/components/sections/cta-band";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { currentSiteKey } from "@/lib/sites/current";

interface HomeProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/");
}

/**
 * The order tells the story a first-time visitor needs: the offer and its
 * proof, how the exchange works, which way in is theirs, the network that
 * makes it real, people who did it, and the ask. A committee's home has the
 * same hero, then the sections the committee picked, and CoCon's is the
 * event page.
 */
export default async function HomePage({ params }: HomeProps) {
  const content = await siteContent();
  const { locale } = await params;
  // `/favicon.ico` and other root files that do not exist land here.
  if (!isLocale(locale)) notFound();

  if ((await currentSiteKey()) === COCON_SITE) {
    return <CoConPage locale={locale} />;
  }

  const committeeSite = await content.getCommitteeSite(locale);
  if (committeeSite) {
    const [next] = await content.listEvents(locale, { limit: 1 });
    return (
      <>
        <HomeHero
          hero={committeeSite.home.hero}
          notice={
            <NextEvent
              event={next}
              locale={locale}
              className="rise mt-8 [--rise-index:4] lg:mt-10"
            />
          }
        />
        <SectionList
          sections={committeeSite.home.sections}
          site={committeeSite}
          content={content}
          locale={locale}
        />
      </>
    );
  }

  const [t, home, featured, latest, committees, events] = await Promise.all([
    getTranslations({ locale, namespace: "Home" }),
    content.getHomePage(locale),
    content.listExperiences(locale, { featured: true, limit: 3 }),
    content.listExperiences(locale, { limit: 12 }),
    content.listCommittees(locale),
    content.listEvents(locale, { limit: 1 }),
  ]);
  // Featured experiences lead; without any, the latest ones.
  const experiences = featured.length > 0 ? featured : latest.slice(0, 3);
  // The hero says where each person went, so it needs both.
  const travelled = latest.filter(
    (experience) => experience.photo && experience.country,
  );

  return (
    <>
      <HomeHero
        hero={home.hero}
        experiences={travelled}
        notice={
          <NextEvent
            event={events[0]}
            locale={locale}
            className="rise mt-8 [--rise-index:4] lg:mt-10"
          />
        }
      />
      <FactList
        variant="strip"
        facts={home.facts}
        locale={locale}
        title={t("factsLabel")}
      />
      {home.about ? <Exchange exchange={home.about} locale={locale} /> : null}
      <Audiences
        audiences={home.audiences}
        headingId="audiences-title"
        heading={home.hero.title}
      />
      {home.network ? (
        <Network
          network={home.network}
          committees={committees}
          locale={locale}
        />
      ) : null}
      <ExperiencesRail
        intro={home.experiences}
        experiences={experiences}
        locale={locale}
      />
      {home.cta ? (
        <CtaBand
          id="info"
          title={home.cta.title}
          lead={home.cta.lead}
          image={home.cta.image}
          primary={home.cta.primary}
          secondary={home.cta.secondary}
        />
      ) : null}
    </>
  );
}
