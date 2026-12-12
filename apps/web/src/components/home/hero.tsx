import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { Experience, HomePage } from "@/lib/content";
import { Lockup } from "../brand/logo";
import { SmartLink } from "../content/smart-link";
import { Actions } from "../sections/actions";
import { Container } from "../sections/container";
import { NightBand } from "../sections/night-band";
import { HeroExperiences, HeroExperiencesRail } from "./hero-experiences";

const rise = (index: number) =>
  ({ "--rise-index": index }) as React.CSSProperties;

/**
 * The opening band. On a phone it is sized by its content so the headline,
 * the lead and the primary action all fit in the first screen; the emblem is
 * already in the header, and a few experiences follow in a row that scrolls
 * by hand. From `lg` it grows to most of the viewport and the right half
 * shows the experiences in motion, or the lockup when there are none and
 * `lockup` is on. A committee's site turns it off: its logo is already in the
 * header.
 */
export function HomeHero({
  hero,
  notice,
  experiences = [],
  lockup = true,
}: {
  hero: HomePage["hero"];
  experiences?: Experience[];
  lockup?: boolean;
  /**
   * Something short and dated, such as the next event. It renders its own
   * spacing, so nothing is left behind when there is nothing to say.
   */
  notice?: ReactNode;
}) {
  return (
    <NightBand
      image={hero.image}
      priority
      as="header"
      scrim={hero.image ? "wash" : "bottom"}
    >
      <Container className="flex flex-col pt-[calc(var(--header-height)+2.5rem)] pb-12 lg:min-h-[min(88svh,50rem)] lg:pb-16">
        <div
          className={cn(
            "grid flex-1 grid-cols-[minmax(0,1fr)] items-end gap-10 lg:gap-16",
            experiences.length > 0
              ? "lg:grid-cols-2"
              : "lg:grid-cols-[minmax(0,1fr)_auto]",
          )}
        >
          <div>
            {hero.eyebrow ? (
              <p className="rise text-blue-strong mb-4 w-fit rounded-full bg-white px-3 py-1 text-sm font-bold">
                {hero.eyebrow}
              </p>
            ) : null}
            <h1
              className="rise type-statement text-display-md lg:text-display-lg max-w-[17ch] text-white"
              style={rise(1)}
            >
              {hero.title}
            </h1>
            {hero.lead ? (
              <p
                className="rise text-lead mt-5 max-w-[36rem] font-light text-white before:mb-5 before:block before:h-px before:w-16 before:bg-white/70 lg:mt-7 lg:before:mb-6"
                style={rise(2)}
              >
                {hero.lead}
              </p>
            ) : null}
            {hero.primary || hero.secondary ? (
              <Actions className="rise mt-8 lg:mt-9" style={rise(3)}>
                {hero.primary ? (
                  <Button asChild size="lg">
                    <SmartLink
                      href={hero.primary.href}
                      data-track="cta-click"
                      data-track-place="hero"
                    >
                      {hero.primary.label}
                      <ArrowRightIcon />
                    </SmartLink>
                  </Button>
                ) : null}
                {hero.secondary ? (
                  <Button asChild variant="outline" size="lg">
                    <SmartLink
                      href={hero.secondary.href}
                      data-track="cta-click"
                      data-track-place="hero"
                    >
                      {hero.secondary.label}
                    </SmartLink>
                  </Button>
                ) : null}
              </Actions>
            ) : null}
            {notice}
          </div>
          {experiences.length > 0 || !lockup ? null : (
            <Lockup
              priority
              className="rise hidden w-[clamp(12rem,18vw,17rem)] opacity-95 lg:block"
            />
          )}
        </div>
      </Container>
      {experiences.length > 0 ? (
        <>
          <HeroExperiences experiences={experiences} />
          <HeroExperiencesRail
            experiences={experiences}
            className="-mt-4 pb-10 lg:hidden"
          />
        </>
      ) : null}
    </NightBand>
  );
}
