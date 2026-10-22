import type { Metadata } from "next";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { Card } from "@iaeste/ui/components/card";

import { RichText } from "@/components/content/rich-text";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { contentFor, prerenderAtBuild, siteContent } from "@/lib/content";
import { loadDetail } from "@/lib/detail";
import { localizedPath } from "@/lib/routes";
import { eventJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { currentSiteKey } from "@/lib/sites/current";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export async function generateStaticParams({
  params,
}: {
  params: { site: string; locale: Locale };
}) {
  // With the CMS, documents render on first request (see `prerenderAtBuild`).
  if (!prerenderAtBuild()) return [];
  const docs = await contentFor(params.site).listEvents(params.locale);
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const content = await siteContent();
  const { locale, slug } = await params;
  const doc = await loadDetail("events", locale, slug, content.getEvent);
  return generatePageMetadata(locale, "/events/[slug]", { slug: doc.slug });
}

export default async function EventPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale, slug } = await params;
  const doc = await loadDetail("events", locale, slug, content.getEvent);
  const [section, t, format] = await Promise.all([
    content.getStaticPage("events", locale),
    getTranslations({ locale, namespace: "Common" }),
    getFormatter({ locale }),
  ]);
  const start = new Date(doc.startsAt);
  const end = doc.endsAt ? new Date(doc.endsAt) : undefined;

  const facts = [
    {
      label: t("date"),
      value: format.dateTime(start, { dateStyle: "full" }),
    },
    {
      label: t("time"),
      value: end
        ? format.dateTimeRange(start, end, { timeStyle: "short" })
        : format.dateTime(start, { timeStyle: "short" }),
    },
    {
      label: t("place"),
      value: doc.online
        ? t("online")
        : [doc.place, doc.city].filter(Boolean).join(", "),
    },
  ];

  return (
    <article>
      <PageHero
        title={doc.title}
        lead={doc.excerpt}
        image={doc.cover}
        before={
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/90 hover:text-white"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {t("backTo", { section: section.title })}
          </Link>
        }
      />
      <Container className="py-section grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        <aside className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start">
          <Card className="gap-5 sm:p-6">
            <dl className="flex flex-col gap-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-ink-soft text-sm font-medium">
                    {fact.label}
                  </dt>
                  <dd className="text-ink mt-1 font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
            {doc.registrationUrl ? (
              <Button asChild size="lg" className="mt-1">
                <a
                  href={doc.registrationUrl}
                  data-track="event-register"
                  data-track-event={doc.slug}
                >
                  {t("register")}
                  <ArrowUpRightIcon />
                </a>
              </Button>
            ) : null}
          </Card>
        </aside>
        <RichText value={doc.body} />
      </Container>
      <JsonLd
        data={eventJsonLd(
          doc,
          localizedPath(locale, "/events/[slug]", { slug: doc.slug }),
          locale,
          await currentSiteKey(),
        )}
      />
    </article>
  );
}
