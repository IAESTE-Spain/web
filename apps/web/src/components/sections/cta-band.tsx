import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";

import type { CallToAction, Media } from "@/lib/content";
import { Emblem } from "../brand/logo";
import { SmartLink } from "../content/smart-link";
import { Actions } from "./actions";
import { Container } from "./container";
import { NightBand } from "./night-band";
import { SectionHeading } from "./section";

/**
 * The closing call to action: a night photo band with the white emblem. The
 * lead sentence and the buttons are optional. `place` is where analytics says
 * a button was clicked.
 */
export function CtaBand({
  id,
  title,
  lead,
  image,
  primary,
  secondary,
  place = "cta-band",
}: {
  id?: string;
  title: string;
  lead?: string;
  image?: Media;
  primary?: CallToAction;
  secondary?: CallToAction;
  place?: string;
}) {
  const headingId = `${id ?? "cta"}-title`;
  return (
    <NightBand image={image} scrim="left" aria-labelledby={headingId}>
      <Container
        id={id}
        className="py-section grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-16"
      >
        <div>
          <Emblem className="mb-6 w-12 sm:w-16 lg:mb-8" />
          <SectionHeading id={headingId} title={title} lead={lead} />
        </div>
        {primary || secondary ? (
          <Actions>
            {primary ? (
              <Button asChild size="lg">
                <SmartLink
                  href={primary.href}
                  data-track="cta-click"
                  data-track-place={place}
                >
                  {primary.label}
                  <ArrowRightIcon />
                </SmartLink>
              </Button>
            ) : null}
            {secondary ? (
              <Button asChild variant="outline" size="lg">
                <SmartLink
                  href={secondary.href}
                  data-track="cta-click"
                  data-track-place={place}
                >
                  {secondary.label}
                </SmartLink>
              </Button>
            ) : null}
          </Actions>
        ) : null}
      </Container>
    </NightBand>
  );
}
