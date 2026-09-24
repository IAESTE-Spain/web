import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { Media } from "@/lib/content";
import { NightBand } from "./night-band";

/**
 * The opening band of every inner page: title set large in the display face,
 * a lead, and room for actions or facts below.
 */
export function PageHero({
  title,
  lead,
  image,
  children,
  before,
  size = "default",
}: {
  title: string;
  lead?: string;
  image?: Media;
  /** Actions or meta under the lead. */
  children?: ReactNode;
  /** Small line above the title, e.g. a back link. */
  before?: ReactNode;
  size?: "default" | "compact";
}) {
  return (
    <NightBand image={image} priority as="header" scrim="bottom">
      <div
        className={cn(
          "max-w-page px-gutter mx-auto flex flex-col justify-end pt-[calc(var(--header-height)+3rem)]",
          size === "default"
            ? "min-h-[min(34rem,78svh)] pb-16 sm:pb-20"
            : "min-h-[24rem] pb-14",
        )}
      >
        {before ? <div className="rise mb-6">{before}</div> : null}
        <h1
          className="rise type-display text-display-lg max-w-[18ch] text-white"
          style={{ "--rise-index": 1 } as React.CSSProperties}
        >
          {title}
        </h1>
        {lead ? (
          <p
            className="rise text-lead mt-6 max-w-2xl text-white/82"
            style={{ "--rise-index": 2 } as React.CSSProperties}
          >
            {lead}
          </p>
        ) : null}
        {children ? (
          <div
            className="rise mt-8"
            style={{ "--rise-index": 3 } as React.CSSProperties}
          >
            {children}
          </div>
        ) : null}
      </div>
    </NightBand>
  );
}
