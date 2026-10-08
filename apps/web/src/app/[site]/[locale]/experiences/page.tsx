import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { ExperienceCard } from "@/components/content/experience-card";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/experiences");
}

export default async function ExperiencesPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, experiences, t] = await Promise.all([
    content.getStaticPage("experiences", locale),
    content.listExperiences(locale),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <Container className="py-section">
        {experiences.length === 0 ? (
          <p className="text-lead text-ink-soft">{t("noExperiences")}</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience) => (
              <li key={experience.id}>
                <ExperienceCard
                  experience={experience}
                  tone="paper"
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                  placeholderLabel={t("photoPlaceholder")}
                />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
