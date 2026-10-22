import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { CommitteeSection } from "@/lib/content";
import { RichText } from "../content/rich-text";
import { SmartLink } from "../content/smart-link";
import { Photo } from "../media/photo";
import { Actions } from "../sections/actions";
import { Container } from "../sections/container";
import { NightBand } from "../sections/night-band";
import { Rail } from "../sections/rail";
import { SectionHeading } from "../sections/section";

/** Where a section sits: one of the two paper tones, or a navy band. */
export type BandTone = "paper" | "paper-deep" | "navy";

type Block<Kind extends CommitteeSection["kind"]> = Extract<
  CommitteeSection,
  { kind: Kind }
>;

/** The full-width background of a section; the content sets its own column. */
function Band({
  tone,
  labelledBy,
  children,
}: {
  tone: BandTone;
  labelledBy?: string;
  children: ReactNode;
}) {
  if (tone === "navy") {
    return (
      <NightBand scrim="even" aria-labelledby={labelledBy}>
        {children}
      </NightBand>
    );
  }
  return (
    <section
      aria-labelledby={labelledBy}
      className={cn(tone === "paper-deep" && "bg-paper-deep")}
    >
      {children}
    </section>
  );
}

/**
 * Text beside a photo, the photo on the side the editor picked. On a phone
 * the text comes first and the photo follows at full width. The photo keeps
 * its own proportions up to a height that never outgrows the screen.
 */
export function ImageText({
  section,
  tone,
  headingId,
}: {
  section: Block<"imageText">;
  tone: BandTone;
  headingId: string;
}) {
  const { heading, body, image, link, imageSide } = section;
  return (
    <Band tone={tone} labelledBy={heading ? headingId : undefined}>
      <Container
        className={cn(
          "py-section grid items-center gap-10 md:gap-16",
          image && "md:grid-cols-2",
        )}
      >
        <div className={cn(image && imageSide === "left" && "md:order-last")}>
          {heading ? <SectionHeading id={headingId} title={heading} /> : null}
          {body.length > 0 ? (
            <RichText value={body} className={cn(heading && "mt-6")} />
          ) : null}
          {link ? (
            <Actions className="mt-8">
              <Button asChild size="lg">
                <SmartLink
                  href={link.href}
                  data-track="cta-click"
                  data-track-place="committee-block"
                >
                  {link.label}
                  <ArrowRightIcon />
                </SmartLink>
              </Button>
            </Actions>
          ) : null}
        </div>
        {image ? (
          <Photo
            image={image}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="max-h-[min(44rem,85svh)] w-full rounded-lg"
            style={{
              aspectRatio: `${String(image.width)} / ${String(image.height)}`,
            }}
          />
        ) : null}
      </Container>
    </Band>
  );
}

/**
 * Photos in a row that scrolls sideways, each at its own proportions and
 * the same height, with its caption under it. The row starts in line with
 * the page column and runs to the edge of the screen.
 */
export function Carousel({
  section,
  tone,
  headingId,
  label,
}: {
  section: Block<"carousel">;
  tone: BandTone;
  headingId: string;
  /** The row's accessible name when the section has no heading. */
  label: string;
}) {
  const { heading, intro, images } = section;
  return (
    <Band tone={tone} labelledBy={heading ? headingId : undefined}>
      {heading ? (
        <Container className="pt-section">
          <SectionHeading id={headingId} title={heading} lead={intro} />
        </Container>
      ) : null}
      <Rail
        label={heading ?? label}
        className={cn("pb-section", heading ? "mt-10 lg:mt-12" : "pt-section")}
      >
        {images.map((image) => (
          <figure key={image.url} className="shrink-0 snap-start">
            <Photo
              image={image}
              sizes="(min-width: 1024px) 40rem, 85vw"
              className="h-72 max-w-[85vw] rounded-lg sm:h-80 lg:h-[26rem] lg:max-w-[48rem]"
              style={{
                aspectRatio: `${String(image.width)} / ${String(image.height)}`,
              }}
            />
            {image.caption ? (
              <figcaption className="text-ink-soft on-night:text-white/70 mt-3 w-0 min-w-full text-sm">
                {image.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </Rail>
    </Band>
  );
}

/** Someone's words in the display face, with who said them. */
export function Quote({
  section,
  tone,
}: {
  section: Block<"quote">;
  tone: BandTone;
}) {
  const { quote, name, role, photo } = section;
  return (
    <Band tone={tone}>
      <Container className="py-section">
        <figure className="max-w-4xl">
          <blockquote className="type-statement text-display-sm lg:text-display-md text-navy on-night:text-white">
            <p>“{quote}”</p>
          </blockquote>
          {name || role ? (
            <figcaption className="mt-8 flex items-center gap-4 lg:mt-10">
              {photo ? (
                <Photo
                  image={photo}
                  sizes="4rem"
                  className="size-14 shrink-0 rounded-full lg:size-16"
                />
              ) : null}
              <span className="flex flex-col">
                {name ? (
                  <span className="text-ink on-night:text-white font-bold">
                    {name}
                  </span>
                ) : null}
                {role ? (
                  <span className="text-ink-soft on-night:text-white/70 text-sm">
                    {role}
                  </span>
                ) : null}
              </span>
            </figcaption>
          ) : null}
        </figure>
      </Container>
    </Band>
  );
}
