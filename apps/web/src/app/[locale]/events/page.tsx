import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { EventRow } from "@/components/content/event-row";
import { PageHero } from "@/components/sections/page-hero";
import { content } from "@/lib/content";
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
  const { locale } = await params;
  const [page, events, t] = await Promise.all([
    content.getStaticPage("events", locale),
    content.listEvents(locale),
    getTranslations({ locale, namespace: "Common" }),
  ]);
  const now = new Date().toISOString();
  const upcoming = events.filter(
    (event) => (event.endsAt ?? event.startsAt) >= now,
  );
  const past = events.filter((event) => (event.endsAt ?? event.startsAt) < now);

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <div className="max-w-page px-gutter py-section mx-auto flex flex-col gap-20">
        <section aria-labelledby="upcoming-title">
          <h2
            id="upcoming-title"
            className="type-display text-display-sm text-navy"
          >
            {t("upcoming")}
          </h2>
          {upcoming.length > 0 ? (
            <ul className="divide-ink/12 border-ink/12 mt-6 divide-y border-y">
              {upcoming.map((event) => (
                <li key={event.id}>
                  <EventRow event={event} locale={locale} />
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
            <h2
              id="past-title"
              className="type-display text-display-sm text-ink-soft"
            >
              {t("past")}
            </h2>
            <ul className="divide-ink/12 border-ink/12 mt-6 divide-y border-y">
              {past.map((event) => (
                <li key={event.id}>
                  <EventRow event={event} locale={locale} past />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
