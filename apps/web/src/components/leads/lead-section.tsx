import type { Committee, Media } from "@/lib/content";
import { Emblem } from "../brand/logo";
import { NightBand } from "../sections/night-band";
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
  locale,
}: {
  id?: string;
  title: string;
  lead: string;
  image?: Media;
  committees: Committee[];
  initialCity?: string;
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
      <div
        id={id}
        className="max-w-page px-gutter py-section mx-auto grid scroll-mt-16 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
      >
        <div className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
          <Emblem className="mb-8 w-14 sm:w-16" />
          <h2
            id={headingId}
            className="type-display text-display-md text-white"
          >
            {title}
          </h2>
          <p className="text-lead mt-5 max-w-md text-white/80">{lead}</p>
        </div>
        <div className="bg-card text-ink shadow-lift rounded-xl p-5 sm:p-8 lg:p-10">
          <LeadForm
            cities={cities}
            universities={universities}
            initialCity={initialCity}
          />
        </div>
      </div>
    </NightBand>
  );
}
