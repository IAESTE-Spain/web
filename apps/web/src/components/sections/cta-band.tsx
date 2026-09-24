import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";

import type { CallToAction, Media } from "@/lib/content";
import { Emblem } from "../brand/logo";
import { SmartLink } from "../content/smart-link";
import { NightBand } from "./night-band";

/**
 * The closing call to action: a night photo band with the white emblem. The
 * lead form will sit in the right-hand column (`#info`) in a later release.
 * The lead sentence and the buttons are optional.
 */
export function CtaBand({
  id,
  title,
  lead,
  image,
  primary,
  secondary,
}: {
  id?: string;
  title: string;
  lead?: string;
  image?: Media;
  primary?: CallToAction;
  secondary?: CallToAction;
}) {
  const headingId = `${id ?? "cta"}-title`;
  return (
    <NightBand image={image} scrim="left" aria-labelledby={headingId}>
      <div
        id={id}
        className="max-w-page px-gutter py-section mx-auto grid items-end gap-12 lg:grid-cols-[1fr_auto]"
      >
        <div className="max-w-3xl">
          <Emblem className="mb-8 w-16 sm:w-20" />
          <h2
            id={headingId}
            className="type-display text-display-md text-white"
          >
            {title}
          </h2>
          {lead ? (
            <p className="text-lead mt-5 max-w-xl text-white/80">{lead}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          {primary ? (
            <Button asChild variant="sky" size="lg">
              <SmartLink href={primary.href}>
                {primary.label}
                <ArrowRightIcon className="transition-transform duration-300 ease-(--ease-out-expo) group-hover/button:translate-x-1" />
              </SmartLink>
            </Button>
          ) : null}
          {secondary ? (
            <Button asChild variant="outline-light" size="lg">
              <SmartLink href={secondary.href}>{secondary.label}</SmartLink>
            </Button>
          ) : null}
        </div>
      </div>
    </NightBand>
  );
}
