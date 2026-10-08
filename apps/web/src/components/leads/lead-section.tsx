import type { LeadInterest } from "@iaeste/validators/lead-options";
import { Card } from "@iaeste/ui/components/card";

import type { Committee, Media } from "@/lib/content";
import { Emblem } from "../brand/logo";
import { Container } from "../sections/container";
import { NightBand } from "../sections/night-band";
import { SectionHeading } from "../sections/section";
import { LeadForm } from "./lead-form";

/**
 * The lead form on a night band: the pitch on the left, the form on a white
 * card on the right. Pages give it the `info` id so links can land on it.
 */
export function LeadSection({
  id = "info",
  title,
  lead,
  image,
  committees,
  initialCity,
  initialInterest,
  locale,
}: {
  id?: string;
  title: string;
  lead: string;
  image?: Media;
  committees: Committee[];
  initialCity?: string;
  initialInterest?: LeadInterest;
  locale: string;
}) {
  const cities = [...new Set(committees.map((c) => c.city))].sort((a, b) =>
    a.localeCompare(b, locale),
  );
  const universities = [
    ...new Set(committees.flatMap((c) => c.universities)),
  ].sort((a, b) => a.localeCompare(b, locale));
  const headingId = `${id}-title`;

  return (
    <NightBand image={image} scrim="left" aria-labelledby={headingId}>
      <Container
        id={id}
        className="py-section grid scroll-mt-16 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
      >
        <div className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <Emblem className="mb-6 w-12 sm:w-16 lg:mb-8" />
          <SectionHeading id={headingId} title={title} lead={lead} />
        </div>
        <Card className="shadow-lift p-5 sm:p-8 lg:p-10">
          <LeadForm
            cities={cities}
            universities={universities}
            initialCity={initialCity}
            initialInterest={initialInterest}
          />
        </Card>
      </Container>
    </NightBand>
  );
}
