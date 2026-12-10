import { useTranslations } from "next-intl";

import type { Locale } from "@iaeste/validators/locale";

import type { ListSection, Media, Workshop } from "@/lib/content";
import { Photo } from "@/components/media/photo";
import { Container } from "@/components/sections/container";
import { coconPath } from "../pages";
import { CoconHero } from "./hero";

/** A workshop has a page of its own once it has a slug and a description. */
export function workshopHref(locale: Locale, workshop: Workshop) {
  return workshop.slug && workshop.description
    ? coconPath(locale, "workshops", workshop.slug)
    : undefined;
}

/**
 * The workshops page: one row per session, its parallel workshops side by
 * side. On phones each row scrolls sideways, one poster at a time.
 */
export function CoconWorkshops({
  section,
  image,
  locale,
}: {
  section: ListSection;
  image?: Media;
  locale: Locale;
}) {
  const t = useTranslations("CoCon.workshops");

  return (
    <>
      <CoconHero
        title={section.heading}
        lead={section.intro}
        image={image}
        size="compact"
      />
      <Container className="py-section flex flex-col gap-16">
        {(section.sessions ?? []).map((session, index) => {
          const id = `session-${String(index + 1)}`;
          return (
            <section key={id} id={id} aria-labelledby={`${id}-title`}>
              <div className="border-ink/12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b pb-3">
                <h2
                  id={`${id}-title`}
                  className="type-display text-display-xs text-navy"
                >
                  {session.label}
                </h2>
                {session.time ? (
                  <p className="text-ink-soft text-lg tabular-nums">
                    {session.time}
                  </p>
                ) : null}
              </div>
              {session.workshops.length > 0 ? (
                <ul
                  // Focusable so the sideways scroll on phones works by keyboard.
                  tabIndex={0}
                  aria-labelledby={`${id}-title`}
                  className="-mx-gutter px-gutter scroll-px-gutter mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
                >
                  {session.workshops.map((workshop) => (
                    <WorkshopCard
                      key={workshop.title}
                      workshop={workshop}
                      href={workshopHref(locale, workshop)}
                    />
                  ))}
                </ul>
              ) : (
                <p className="border-ink/25 text-ink-soft mt-6 rounded-lg border border-dashed px-5 py-8">
                  {t("announced")}
                </p>
              )}
            </section>
          );
        })}
      </Container>
    </>
  );
}

function WorkshopCard({
  workshop,
  href,
}: {
  workshop: Workshop;
  href?: string;
}) {
  const t = useTranslations("CoCon.workshops");

  return (
    <li className="group relative flex w-[78%] shrink-0 snap-start flex-col gap-3 sm:w-auto">
      <WorkshopPoster
        workshop={workshop}
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 78vw"
      />
      <h3 className="text-ink text-lg leading-snug font-bold">
        {href ? (
          <a
            href={href}
            className="group-hover:underline group-hover:underline-offset-4 after:absolute after:inset-0"
          >
            {workshop.title}
          </a>
        ) : (
          workshop.title
        )}
      </h3>
      {workshop.leaders ? (
        <p className="text-ink-soft -mt-1">{workshop.leaders}</p>
      ) : null}
      {workshop.level ? (
        <p className="text-sm font-semibold text-[var(--list-bullet-color,var(--navy))]">
          {t(workshop.level)}
        </p>
      ) : null}
    </li>
  );
}

/** The workshop's Instagram poster, or a frame that says it is on its way. */
export function WorkshopPoster({
  workshop,
  sizes,
}: {
  workshop: Workshop;
  sizes: string;
}) {
  const t = useTranslations("CoCon.workshops");

  return (
    <div className="relative">
      <Photo
        image={workshop.image}
        sizes={sizes}
        tone="paper"
        className="aspect-[4/5] rounded-lg"
      />
      {workshop.image ? null : (
        <p className="text-ink-soft absolute inset-x-0 bottom-0 p-4 text-sm">
          {t("photoSoon")}
        </p>
      )}
    </div>
  );
}
