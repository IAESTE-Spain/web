import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { isLocale } from "@iaeste/validators/locale";

import { SectionList } from "@/components/committee/sections";
import { FactList } from "@/components/content/fact-list";
import { Audiences } from "@/components/home/audiences";
import { CommitteeLife } from "@/components/home/committee-life";
import { Exchange } from "@/components/home/exchange";
import { ExperiencesRail } from "@/components/home/experiences-rail";
import { HomeHero } from "@/components/home/hero";
import { Network } from "@/components/home/network";
import { NextEvent } from "@/components/home/next-event";
import { LeadSection } from "@/components/leads/lead-section";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { committeeLife } from "@/lib/students-page";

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
 * The order tells the story a student needs: the offer and its proof, people
 * who did it, how the exchange works, life in a committee, where the
 * committees are, and the form. Companies and universities get one line at
 * the end. A committee's home has the same hero, then the sections the
 * committee picked.
 */
export default async function HomePage({ params }: HomeProps) {
  const content = await siteContent();
  const { locale } = await params;
  // `/favicon.ico` and other root files that do not exist land here.
  if (!isLocale(locale)) notFound();

  const committeeSite = await content.getCommitteeSite(locale);
  if (committeeSite) {
    const [next] = await content.listEvents(locale, { limit: 1 });
    return (
      <>
        <HomeHero
          hero={committeeSite.home.hero}
          lockup={false}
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

  const [t, home, life, featured, latest, committees, events] =
    await Promise.all([
      getTranslations({ locale }),
      content.getHomePage(locale),
      committeeLife(content, locale),
      content.listExperiences(locale, {
        kind: "internship",
        featured: true,
        limit: 3,
      }),
      content.listExperiences(locale, { kind: "internship", limit: 12 }),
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
        title={t("Home.factsLabel")}
      />
      <ExperiencesRail
        intro={home.experiences}
        experiences={experiences}
        locale={locale}
      />
      {home.about ? (
        <Exchange exchange={home.about} locale={locale} tone="paper" />
      ) : null}
      {life ? (
        <CommitteeLife life={life} content={content} locale={locale} />
      ) : null}
      {home.network ? (
        <Network
          network={home.network}
          committees={committees}
          locale={locale}
        />
      ) : null}
      <LeadSection
        title={home.cta?.title ?? t("Finder.formTitle")}
        lead={home.cta?.lead ?? t("Finder.formLead")}
        image={home.cta?.image}
        committees={committees}
        locale={locale}
      />
      <Audiences items={home.audiences.items} label={t("Home.organisations")} />
    </>
  );
}
