import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { Experience, HomePage } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { ExperienceCard } from "../content/experience-card";
import { Container } from "../sections/container";
import { NightBand } from "../sections/night-band";
import { Rail } from "../sections/rail";
import { SectionHeading } from "../sections/section";

export async function ExperiencesRail({
  intro,
  experiences,
  locale,
  headingId = "experiences-title",
}: {
  intro: HomePage["experiences"];
  experiences: Experience[];
  locale: Locale;
  headingId?: string;
}) {
  const t = await getTranslations({ locale });
  if (experiences.length === 0) return null;

  return (
    <NightBand aria-labelledby={headingId} scrim="even">
      <Container className="pt-section">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id={headingId}
            title={intro?.title ?? t("Nav.experiences")}
            lead={intro?.lead}
            className="max-w-xl"
          />
          <Button asChild variant="outline" className="self-start md:self-auto">
            <Link href="/experiences">
              {t("Common.allExperiences")}
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </Container>
      <Rail
        label={t("Home.experiencesRail")}
        className="pb-section lg:max-w-page lg:px-gutter mt-10 lg:mx-auto lg:mt-12 lg:grid lg:grid-cols-3 lg:overflow-visible"
      >
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            sizes="(min-width: 1024px) 26rem, 80vw"
            placeholderLabel={t("Common.photoPlaceholder")}
            readMoreLabel={t("Common.readMore")}
            className="w-[min(80vw,22rem)] shrink-0 snap-start lg:w-auto"
          />
        ))}
      </Rail>
    </NightBand>
  );
}
