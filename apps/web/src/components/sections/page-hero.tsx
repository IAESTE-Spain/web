import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { Media } from "@/lib/content";
import { Container } from "./container";
import { NightBand } from "./night-band";

/**
 * The opening band of every inner page: title in the statement face, a lead,
 * and room for actions or facts below. A photo is washed in IAESTE blue. On phones it is as tall as its text;
 * from `lg` it takes a fixed share of the viewport.
 */
export function PageHero({
  title,
  subtitle,
  lead,
  image,
  children,
  before,
  size = "default",
}: {
  title: string;
  /** A line set with the title, such as an event's date and place. */
  subtitle?: ReactNode;
  lead?: string;
  image?: Media;
  /** Actions or meta under the lead. */
  children?: ReactNode;
  /** Small line above the title, e.g. a back link. */
  before?: ReactNode;
  size?: "default" | "compact";
}) {
  return (
    <NightBand
      image={image}
      priority
      as="header"
      scrim={image ? "wash" : "bottom"}
    >
      <Container
        className={cn(
          "flex flex-col justify-end pt-[calc(var(--header-height)+2rem)] lg:pt-[calc(var(--header-height)+3rem)]",
          size === "default"
            ? "pb-12 lg:min-h-[min(34rem,78svh)] lg:pb-20"
            : "pb-10 lg:min-h-[24rem] lg:pb-14",
        )}
      >
        {before ? <div className="rise mb-5">{before}</div> : null}
        <h1
          className="rise type-statement text-display-md lg:text-display-lg max-w-[18ch] text-white"
          style={{ "--rise-index": 1 } as React.CSSProperties}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            className="rise type-display text-display-xs lg:text-display-sm mt-3 text-white lg:mt-4"
            style={{ "--rise-index": 1 } as React.CSSProperties}
          >
            {subtitle}
          </p>
        ) : null}
        {lead ? (
          <p
            className="rise text-lead mt-5 max-w-2xl font-light text-white/90 before:mb-5 before:block before:h-px before:w-16 before:bg-white/70 lg:mt-6 lg:before:mb-6"
            style={{ "--rise-index": 2 } as React.CSSProperties}
          >
            {lead}
          </p>
        ) : null}
        {children ? (
          <div
            className="rise mt-7 lg:mt-8"
            style={{ "--rise-index": 3 } as React.CSSProperties}
          >
            {children}
          </div>
        ) : null}
      </Container>
    </NightBand>
  );
}
