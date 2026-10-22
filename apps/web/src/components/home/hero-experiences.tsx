import type { CSSProperties } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { Experience } from "@/lib/content";
import { DocLink } from "../content/doc-link";
import { Photo } from "../media/photo";
import { Container } from "../sections/container";
import { PausableMotion } from "./pausable-motion";

/** Repeats `items` until there are at least `min`, so a lane never runs out. */
function repeat<T>(items: T[], min: number): T[] {
  let out = items;
  while (items.length > 0 && out.length < min) out = out.concat(items);
  return out;
}

/**
 * The person's photo with their first name and where they went over its
 * foot. With `link`, the whole card opens the story.
 */
function PhotoCard({
  experience,
  width,
  link,
  className,
}: {
  experience: Experience;
  /** The card's width in rem, for the image request. */
  width: number;
  link?: boolean;
  className?: string;
}) {
  const { photo } = experience;
  // A photo wider than the 4:5 frame is cropped at the sides, so it needs more pixels.
  const cover = photo ? Math.max(1, (1.25 * photo.width) / photo.height) : 1;

  return (
    <figure
      className={cn(
        "relative aspect-[4/5] shrink-0 overflow-hidden rounded-xl",
        className,
      )}
    >
      <Photo
        image={photo}
        sizes={`${String(Math.ceil(width * cover))}rem`}
        className="absolute inset-0"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,oklch(0.2_0.05_238/0.85))] px-3 pt-8 pb-2.5 text-sm leading-tight text-white">
        {link ? (
          <DocLink
            route="/experiences/[slug]"
            slug={experience.slug}
            className="block truncate font-bold after:absolute after:inset-0"
          >
            {experience.person}
          </DocLink>
        ) : (
          <b className="block truncate">{experience.person}</b>
        )}
        <span className="block truncate text-white/85">
          {experience.country}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Three columns read as near and far layers: each moves at its own speed
 * (`seconds` per card) and, where scroll-driven animations exist, drifts by
 * its own distance as the page scrolls. The far ones are a little faded, and
 * each starts part-way through its loop so the rows do not line up.
 */
const lanes = [
  { seconds: 20, drift: "-2rem", delay: "-30s", className: "opacity-75" },
  { seconds: 9, drift: "-7rem", delay: "-4s", reverse: true },
  { seconds: 14, drift: "-4rem", delay: "-19s", className: "opacity-90" },
];

/**
 * The right half of the home hero from `lg`, from under the header to the
 * foot of the band and no wider than the page column: columns of
 * photographs moving at different speeds. It is decoration, hidden from
 * assistive technology; the same stories are linked from the experiences
 * rail further down.
 */
export function HeroExperiences({
  experiences,
}: {
  /** Each with a photo and a country. */
  experiences: Experience[];
}) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block">
      <Container className="grid h-full grid-cols-2 grid-rows-[minmax(0,1fr)] gap-16 pt-(--header-height)">
        <PausableMotion className="pointer-events-auto relative col-start-2">
          <div
            aria-hidden
            className="grid h-full grid-cols-3 gap-3 overflow-hidden rounded-t-4xl [contain:layout_paint]"
          >
            {lanes.map((lane, index) => {
              const cards = repeat(
                repeat(experiences, lanes.length).filter(
                  (_, i) => i % lanes.length === index,
                ),
                4,
              );
              return (
                <div
                  key={lane.seconds}
                  className={cn("lane-in overflow-hidden", lane.className)}
                  style={
                    {
                      "--drift": lane.drift,
                      "--lane-index": index,
                      "--lane-from": `translate3d(0, ${lane.reverse ? "-" : ""}2rem, 0)`,
                    } as CSSProperties
                  }
                >
                  <div className="scroll-drift">
                    <div
                      className={cn(
                        "marquee flex flex-col",
                        lane.reverse && "marquee-reverse",
                      )}
                      style={
                        {
                          "--marquee-duration": `${String(cards.length * lane.seconds)}s`,
                          "--marquee-delay": lane.delay,
                        } as CSSProperties
                      }
                    >
                      {[false, true].map((copy) => (
                        <div
                          key={String(copy)}
                          inert={copy}
                          className="flex flex-col gap-3 pb-3"
                        >
                          {cards.map((experience, i) => (
                            <PhotoCard
                              key={`${experience.id}-${String(i)}`}
                              experience={experience}
                              width={12}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </PausableMotion>
      </Container>
    </div>
  );
}

/**
 * The phone version: one row of every photo sliding sideways, with the same
 * pause rules as the columns. With reduced motion it is a row that scrolls
 * by hand instead.
 */
export function HeroExperiencesRail({
  experiences,
  className,
}: {
  experiences: Experience[];
  className?: string;
}) {
  // Not a focus stop of its own: tabbing through the cards scrolls the row
  // by hand, and pauses it while it moves.
  return (
    <PausableMotion className={cn("relative", className)}>
      <div
        style={{ "--lane-from": "translate3d(2rem, 0, 0)" } as CSSProperties}
        className="rail lane-in px-gutter overflow-x-auto motion-safe:overflow-hidden motion-safe:px-0"
      >
        <div
          className="marquee marquee-x flex w-max"
          style={
            {
              "--marquee-duration": `${String(experiences.length * 5)}s`,
            } as CSSProperties
          }
        >
          {[false, true].map((copy) => (
            <div
              key={String(copy)}
              inert={copy}
              className={cn("flex gap-3 pr-3", copy && "motion-reduce:hidden")}
            >
              {experiences.map((experience) => (
                <PhotoCard
                  key={experience.id}
                  experience={experience}
                  width={9}
                  link
                  className="w-36"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </PausableMotion>
  );
}
