import type { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";
import { isLocale } from "@iaeste/validators/locale";

import { Audiences } from "@/components/home/audiences";
import { Exchange } from "@/components/home/exchange";
import { ExperiencesRail } from "@/components/home/experiences-rail";
import { HomeHero } from "@/components/home/hero";
import { Network } from "@/components/home/network";
import { NextEvent } from "@/components/home/next-event";
import { CtaBand } from "@/components/sections/cta-band";
import { content } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface HomeProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/");
}

export default async function HomePage({ params }: HomeProps) {
  const { locale } = await params;
  // `/favicon.ico` and other root files that do not exist land here.
  if (!isLocale(locale)) notFound();

  const [home, featured, committees, events] = await Promise.all([
    content.getHomePage(locale),
    content.listExperiences(locale, { featured: true, limit: 3 }),
    content.listCommittees(locale),
    content.listEvents(locale, { limit: 1 }),
  ]);
  // Featured experiences lead; without any, the latest ones.
  const experiences =
    featured.length > 0
      ? featured
      : await content.listExperiences(locale, { limit: 3 });

  return (
    <>
      <HomeHero hero={home.hero} facts={home.facts} locale={locale} />
      <NextEvent event={events[0]} locale={locale} />
      <Audiences
        audiences={home.audiences}
        headingId="audiences-title"
        heading={home.hero.title}
      />
      {home.about ? <Exchange exchange={home.about} locale={locale} /> : null}
      <ExperiencesRail
        intro={home.experiences}
        experiences={experiences}
        locale={locale}
      />
      {home.network ? (
        <Network
          network={home.network}
          committees={committees}
          locale={locale}
        />
      ) : null}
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
