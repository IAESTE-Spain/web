import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { Experience, HomePage } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { ExperienceCard } from "../content/experience-card";
import { NightBand } from "../sections/night-band";

export async function ExperiencesRail({
  intro,
  experiences,
  locale,
}: {
  intro: HomePage["experiences"];
  experiences: Experience[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale });
  if (experiences.length === 0) return null;

  return (
    <NightBand aria-labelledby="experiences-title" scrim="even">
      <div className="max-w-page px-gutter pt-section mx-auto">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              id="experiences-title"
              className="type-display text-display-md text-white"
            >
              {intro?.title ?? t("Nav.experiences")}
            </h2>
            {intro?.lead ? (
              <p className="text-lead mt-4 max-w-md text-white/75">
                {intro.lead}
              </p>
            ) : null}
          </div>
          <Button asChild variant="outline-light">
            <Link href="/experiences">
              {t("Common.allExperiences")}
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </div>
      <div
        role="region"
        aria-label={t("Home.experiencesRail")}
        tabIndex={0}
        className="rail px-gutter pb-section lg:max-w-page mt-12 flex snap-x snap-mandatory scroll-px-(--spacing-gutter) gap-5 overflow-x-auto focus-visible:outline-offset-[-3px] lg:mx-auto lg:grid lg:grid-cols-3 lg:overflow-visible"
      >
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            sizes="(min-width: 1024px) 26rem, 80vw"
            placeholderLabel={t("Common.photoPlaceholder")}
            className="w-[min(80vw,22rem)] shrink-0 snap-start lg:w-auto"
          />
        ))}
      </div>
    </NightBand>
  );
}
