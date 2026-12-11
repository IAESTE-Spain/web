import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { ContentSource } from "@/lib/content";
import { provenanceFor } from "@/lib/provenance";
import { Container } from "../sections/container";
import { Rail } from "../sections/rail";
import { RailArrows } from "../sections/rail-arrows";
import { SectionHeading } from "../sections/section";
import { ExperienceCard } from "./experience-card";

/** The stories of the site's volunteers; nothing when there are none. */
export async function Volunteers({
  content,
  locale,
}: {
  content: ContentSource;
  locale: Locale;
}) {
  const [volunteers, t, origin] = await Promise.all([
    content.listExperiences(locale, { kind: "volunteer" }),
    getTranslations({ locale, namespace: "Common" }),
    provenanceFor(content, "/experiences/[slug]", locale),
  ]);
  if (volunteers.length === 0) return null;

  return (
    <section
      id="volunteers"
      aria-labelledby="volunteers-title"
      className="bg-paper-deep py-section scroll-mt-[var(--header-height)]"
    >
      <Container className="flex items-end justify-between gap-6">
        <SectionHeading
          id="volunteers-title"
          title={t("volunteers")}
          lead={t("volunteersLead")}
        />
        <RailArrows rail="volunteers-rail" />
      </Container>
      <Rail
        id="volunteers-rail"
        label={t("volunteersRail")}
        className="mt-10 lg:mt-12"
      >
        {volunteers.map((volunteer) => (
          <ExperienceCard
            key={volunteer.id}
            experience={volunteer}
            tone="paper"
            sizes="(min-width: 640px) 22rem, 80vw"
            placeholderLabel={t("photoPlaceholder")}
            readMoreLabel={t("readMore")}
            className="w-[min(80vw,22rem)] shrink-0 snap-start"
            {...origin(volunteer)}
          />
        ))}
      </Rail>
    </section>
  );
}
