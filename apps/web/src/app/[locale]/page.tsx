import type { Metadata } from "next";

import type { Locale } from "@iaeste/validators/locale";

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

  const [home, experiences, committees, events] = await Promise.all([
    content.getHomePage(locale),
    content.listExperiences(locale, { limit: 3 }),
    content.listCommittees(locale),
    content.listEvents(locale, { limit: 1 }),
  ]);

  return (
    <>
      <HomeHero hero={home.hero} facts={home.facts} locale={locale} />
      <NextEvent event={events[0]} locale={locale} />
      <Audiences
        audiences={home.audiences}
        headingId="audiences-title"
        heading={home.hero.title}
      />
      <Exchange exchange={home.exchange} locale={locale} />
      <ExperiencesRail
        intro={home.experiences}
        experiences={experiences}
        locale={locale}
      />
      <Network network={home.network} committees={committees} locale={locale} />
      <CtaBand
        id="info"
        title={home.cta.title}
        lead={home.cta.lead}
        image={home.cta.image}
        primary={home.cta.primary}
        secondary={home.cta.secondary}
      />
    </>
  );
}
