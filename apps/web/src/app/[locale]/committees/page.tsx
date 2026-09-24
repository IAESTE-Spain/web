import type { Metadata } from "next";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { NetworkMap } from "@/components/home/network-map";
import { CtaBand } from "@/components/sections/cta-band";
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
  return generatePageMetadata(locale, "/committees");
}

/**
 * The committee finder. For now: the list and the network graphic. The
 * interactive map and search replace the right-hand column later.
 */
export default async function CommitteesPage({ params }: PageProps) {
  const { locale } = await params;
  const [page, committees, t] = await Promise.all([
    content.getStaticPage("committees", locale),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <div className="max-w-page px-gutter py-section mx-auto grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <section aria-labelledby="committee-list-title">
          <h2
            id="committee-list-title"
            className="type-display text-display-sm text-navy"
          >
            {t("Committees.listTitle")}
          </h2>
          <ul className="mt-8 flex flex-col gap-4">
            {committees.map((committee) => (
              <li
                key={committee.id}
                id={committee.slug}
                className="bg-card shadow-soft rounded-lg p-6"
              >
                <p className="text-blue-strong text-sm font-bold">
                  {committee.region}
                </p>
                <h3 className="type-display text-display-xs text-ink mt-1">
                  {committee.city}
                </h3>
                <p className="text-ink-soft mt-2">
                  {committee.universities.join(" · ")}
                </p>
                {committee.email || committee.website ? (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
                    {committee.email ? (
                      <a
                        href={`mailto:${committee.email}`}
                        className="text-blue-strong inline-flex items-center gap-1.5 hover:underline"
                      >
                        <MailIcon aria-hidden className="size-4" />
                        {committee.email}
                      </a>
                    ) : null}
                    {committee.website ? (
                      <a
                        href={committee.website}
                        className="text-blue-strong inline-flex items-center gap-1.5 hover:underline"
                      >
                        {new URL(committee.website).host}
                        <ArrowUpRightIcon aria-hidden className="size-4" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
        <section
          aria-labelledby="committee-map-title"
          className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start"
        >
          <h2 id="committee-map-title" className="sr-only">
            {t("Committees.mapTitle")}
          </h2>
          <div className="bg-card shadow-soft rounded-xl p-6 sm:p-10">
            <NetworkMap
              committees={committees}
              label={t("Home.networkMapLabel")}
              legend={{
                committee: t("Home.legendCommittee"),
                city: t("Home.legendCity"),
              }}
            />
          </div>
          <p className="text-ink-soft mt-4 text-sm">
            {t("Committees.mapSoon")}
          </p>
        </section>
      </div>
      <CtaBand
        title={t("Committees.noCommittee")}
        lead={t("Committees.noCommitteeBody")}
        primary={{ label: t("Nav.getInvolved"), href: "/get-involved" }}
        secondary={{ label: t("Contact.write"), href: "/contact" }}
      />
    </>
  );
}
