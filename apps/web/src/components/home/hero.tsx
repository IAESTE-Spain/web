import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";

import type { HomePage } from "@/lib/content";
import { Lockup } from "../brand/logo";
import { SmartLink } from "../content/smart-link";
import { Actions } from "../sections/actions";
import { Container } from "../sections/container";
import { NightBand } from "../sections/night-band";

const rise = (index: number) =>
  ({ "--rise-index": index }) as React.CSSProperties;

/**
 * The opening band. On a phone it is sized by its content so the headline,
 * the lead and the primary action all fit in the first screen; the emblem is
 * already in the header. From `lg` it grows to most of the viewport and the
 * lockup joins on the right.
 */
export function HomeHero({
  hero,
  notice,
}: {
  hero: HomePage["hero"];
  /**
   * Something short and dated, such as the next event. It renders its own
   * spacing, so nothing is left behind when there is nothing to say.
   */
  notice?: ReactNode;
}) {
  return (
    <NightBand image={hero.image} priority as="header" scrim="bottom">
      <Container className="flex flex-col pt-[calc(var(--header-height)+2.5rem)] pb-12 lg:min-h-[min(88svh,50rem)] lg:pb-16">
        <div className="grid flex-1 grid-cols-[minmax(0,1fr)] items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div>
            {hero.eyebrow ? (
              <p className="rise text-sky mb-4 text-sm font-semibold">
                {hero.eyebrow}
              </p>
            ) : null}
            <h1
              className="rise type-display text-display-md lg:text-display-lg max-w-[17ch] text-white"
              style={rise(1)}
            >
              {hero.title}
            </h1>
            {hero.lead ? (
              <p
                className="rise text-lead mt-5 max-w-[36rem] text-white/85 lg:mt-7"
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
          <Lockup
            priority
            className="rise hidden w-[clamp(12rem,18vw,17rem)] opacity-95 lg:block"
          />
        </div>
      </Container>
    </NightBand>
  );
}
