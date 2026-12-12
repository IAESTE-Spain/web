import type { ReactNode } from "react";

import { Card } from "@iaeste/ui/components/card";
import { phoneCountries } from "@iaeste/validators/phone-countries";

import type { Committee, Media } from "@/lib/content";
import { groupUniversities } from "@/lib/leads/form";
import { Emblem } from "../brand/logo";
import { Container } from "../sections/container";
import { NightBand } from "../sections/night-band";
import { SectionHeading } from "../sections/section";
import { LeadForm } from "./lead-form";

/**
 * A lead form on a night band: the pitch on the left, the form on a white
 * card on the right. Pages give it the `info` id so links can land on it.
 */
export function FormSection({
  id = "info",
  title,
  lead,
  image,
  aside,
  children,
}: {
  id?: string;
  title: string;
  lead: string;
  image?: Media;
  /** Shown under the pitch, e.g. an email address as an alternative. */
  aside?: ReactNode;
  children: ReactNode;
}) {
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
          {aside}
        </div>
        <Card className="shadow-lift p-5 sm:p-8 lg:p-10">{children}</Card>
      </Container>
    </NightBand>
  );
}

/** The student lead form in its section. */
export function LeadSection({
  committees,
  initialUniversity,
  locale,
  ...section
}: {
  id?: string;
  title: string;
  lead: string;
  image?: Media;
  committees: Committee[];
  /** Preselected in the form, e.g. the university of a committee's site. */
  initialUniversity?: string;
  locale: string;
}) {
  return (
    <FormSection {...section}>
      <LeadForm
        universityGroups={groupUniversities(committees, locale)}
        initialUniversity={initialUniversity}
        phoneCountries={phoneCountries(locale)}
      />
    </FormSection>
  );
}
