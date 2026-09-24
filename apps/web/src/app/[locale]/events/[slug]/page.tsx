import type { Metadata } from "next";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { locales } from "@iaeste/validators/locale";

import { RichText } from "@/components/content/rich-text";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { content, prerenderAtBuild } from "@/lib/content";
import { loadDetail } from "@/lib/detail";
import { localizedPath } from "@/lib/routes";
import { eventJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

const TIME_ZONE = "Europe/Madrid";

export async function generateStaticParams() {
  // With the CMS, documents render on first request (see `prerenderAtBuild`).
  if (!prerenderAtBuild()) return [];
  const lists = await Promise.all(
    locales.map(async (locale) =>
      (await content.listEvents(locale)).map((doc) => ({
        locale,
        slug: doc.slug,
      })),
    ),
  );
  return lists.flat();
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const doc = await loadDetail("events", locale, slug, content.getEvent);
  return generatePageMetadata(locale, "/events/[slug]", { slug: doc.slug });
}

export default async function EventPage({ params }: PageProps) {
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
      value: format.dateTime(start, { dateStyle: "full", timeZone: TIME_ZONE }),
    },
    {
      label: t("time"),
      value: end
        ? format.dateTimeRange(start, end, {
            timeStyle: "short",
            timeZone: TIME_ZONE,
          })
        : format.dateTime(start, { timeStyle: "short", timeZone: TIME_ZONE }),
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
            className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {t("backTo", { section: section.title })}
          </Link>
        }
      />
      <div className="max-w-page px-gutter py-section mx-auto grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        <aside className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start">
          <dl className="bg-card shadow-soft flex flex-col gap-5 rounded-xl p-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-ink-soft text-sm font-medium">
                  {fact.label}
                </dt>
                <dd className="text-ink first-letter: mt-1 font-semibold">
                  {fact.value}
                </dd>
              </div>
            ))}
            {doc.registrationUrl ? (
              <Button asChild size="lg" className="mt-2">
                <a href={doc.registrationUrl}>
                  {t("register")}
                  <ArrowUpRightIcon />
                </a>
              </Button>
            ) : null}
          </dl>
        </aside>
        <RichText value={doc.body} />
      </div>
      <JsonLd
        data={eventJsonLd(
          doc,
          localizedPath(locale, "/events/[slug]", { slug: doc.slug }),
          locale,
        )}
      />
    </article>
  );
}
