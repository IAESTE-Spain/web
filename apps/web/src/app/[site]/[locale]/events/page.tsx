import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { EventRow } from "@/components/content/event-row";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section";
import { siteContent } from "@/lib/content";
import { provenanceFor } from "@/lib/provenance";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/events");
}

export default async function EventsPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, events, t, origin] = await Promise.all([
    content.getStaticPage("events", locale),
    content.listEvents(locale),
    getTranslations({ locale, namespace: "Common" }),
    provenanceFor(content, "/events/[slug]", locale),
  ]);
  const now = new Date().toISOString();
  const upcoming = events.filter(
    (event) => (event.endsAt ?? event.startsAt) >= now,
  );
  const past = events.filter((event) => (event.endsAt ?? event.startsAt) < now);

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <Container className="py-section flex flex-col gap-16 lg:gap-20">
        <section aria-labelledby="upcoming-title">
          <SectionHeading id="upcoming-title" title={t("upcoming")} size="sm" />
          {upcoming.length > 0 ? (
            <ul className="divide-ink/12 border-ink/12 mt-6 divide-y border-y">
              {upcoming.map((event) => (
                <li key={event.id}>
                  <EventRow
                    event={event}
                    locale={locale}
                    away={origin(event).away}
                    organiser={origin(event).committee}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-lead text-ink-soft mt-6 max-w-xl">
              {t("noEvents")}
            </p>
          )}
        </section>
        {past.length > 0 ? (
          <section aria-labelledby="past-title">
            <SectionHeading id="past-title" title={t("past")} size="sm" />
            <ul className="divide-ink/12 border-ink/12 mt-6 divide-y border-y">
              {past.map((event) => (
                <li key={event.id}>
                  <EventRow
                    event={event}
                    locale={locale}
                    past
                    away={origin(event).away}
                    organiser={origin(event).committee}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </>
  );
}
