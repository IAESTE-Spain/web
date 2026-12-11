import type { Metadata } from "next";
import { ArrowUpRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { isCommitteeSite } from "@iaeste/validators/site";

import { ExperienceCard } from "@/components/content/experience-card";
import { ExperienceExplorer } from "@/components/content/experience-explorer";
import { Actions } from "@/components/sections/actions";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { siteContent } from "@/lib/content";
import { experienceCountries } from "@/lib/experience-countries";
import { provenanceFor } from "@/lib/provenance";
import { localizedPath } from "@/lib/routes";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/site";
import { currentSiteKey } from "@/lib/sites/current";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/experiences");
}

/**
 * The stories, under a world map of where they happened that lists only
 * the ones in view. A committee without stories of its own yet points to
 * the whole network's on the national site.
 */
export default async function ExperiencesPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, experiences, t, origin, site] = await Promise.all([
    content.getStaticPage("experiences", locale),
    content.listExperiences(locale, { kind: "internship" }),
    getTranslations({ locale }),
    provenanceFor(content, "/experiences/[slug]", locale),
    currentSiteKey(),
  ]);

  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        image={page.heroImage}
        size="compact"
      />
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
          <ExperienceExplorer
            countries={experienceCountries(experiences, locale)}
            items={experiences.map((experience) => ({
              id: experience.id,
              country: experience.countryCode,
              card: (
                <ExperienceCard
                  experience={experience}
                  tone="paper"
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                  placeholderLabel={t("Common.photoPlaceholder")}
                  readMoreLabel={t("Common.readMore")}
                  {...origin(experience)}
                />
              ),
            }))}
          />
        )}
      </Container>
    </>
  );
}
