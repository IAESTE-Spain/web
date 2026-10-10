import type { Metadata } from "next";
import { ArrowUpRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { isCommitteeSite } from "@iaeste/validators/site";

import { ExperienceCard } from "@/components/content/experience-card";
import { ExperienceMap } from "@/components/content/experience-map";
import { Actions } from "@/components/sections/actions";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { siteContent } from "@/lib/content";
import {
  experienceCountries,
  selectedCountry,
} from "@/lib/experience-countries";
import { provenanceFor } from "@/lib/provenance";
import { localizedPath } from "@/lib/routes";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/site";
import { currentSiteKey } from "@/lib/sites/current";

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
  return generatePageMetadata(locale, "/experiences");
}

/**
 * The stories, under a world map of where they happened. `?country=` keeps
 * one country's. A committee without stories of its own yet points to the
 * whole network's on the national site.
 */
export default async function ExperiencesPage({
  params,
  searchParams,
}: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const query = await searchParams;
  const [page, experiences, t, origin, site] = await Promise.all([
    content.getStaticPage("experiences", locale),
    content.listExperiences(locale),
    getTranslations({ locale }),
    provenanceFor(content, "/experiences/[slug]", locale),
    currentSiteKey(),
  ]);
  const countries = experienceCountries(experiences, locale);
  const selected = selectedCountry(query.country, countries);

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <Container className="py-section">
        {experiences.length === 0 ? (
          <>
            <p className="text-lead text-ink-soft">
              {t("Common.noExperiences")}
            </p>
            {isCommitteeSite(site) ? (
              <Actions className="mt-8">
                <Button asChild variant="outline">
                  <a href={absoluteUrl(localizedPath(locale, "/experiences"))}>
                    {t("Committee.networkExperiences")}
                    <ArrowUpRightIcon />
                  </a>
                </Button>
              </Actions>
            ) : null}
          </>
        ) : (
          <>
            <ExperienceMap
              countries={countries}
              selected={selected}
              labels={{
                map: t("Common.experiencesMap"),
                all: t("Common.allCountries"),
                filter: t("Common.filterByCountry"),
              }}
            />
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {experiences
                .filter(
                  (experience) =>
                    !selected || experience.countryCode === selected,
                )
                .map((experience) => (
                  <li key={experience.id}>
                    <ExperienceCard
                      experience={experience}
                      tone="paper"
                      sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                      placeholderLabel={t("Common.photoPlaceholder")}
                      {...origin(experience)}
                    />
                  </li>
                ))}
            </ul>
          </>
        )}
      </Container>
    </>
  );
}
