import type * as React from "react";

import { cn } from "@iaeste/ui/lib/utils";

/**
 * The one card: a padded, rounded surface. `tone="paper"` is a white card
 * (also inside night bands, where it marks itself `.on-paper` so buttons in
 * it stay blue); `tone="night"` is a navy card whose contents restyle
 * through `.on-night`. `interactive` lifts the card on hover for cards that
 * are links.
 */
function Card({
  className,
  tone = "paper",
  interactive = false,
  as: Tag = "div",
  ...props
}: React.ComponentProps<"div"> & {
  tone?: "paper" | "night";
  interactive?: boolean;
  /** The element to render, e.g. `section` when the card is a landmark. */
  as?: "div" | "section" | "article";
}) {
  return (
    <Tag
      data-slot="card"
      data-tone={tone}
      className={cn(
        "relative flex flex-col gap-3 rounded-xl p-6 sm:p-8",
        tone === "paper"
          ? "on-paper bg-card text-ink shadow-soft"
          : "on-night bg-navy text-white",
        interactive &&
          "hover:shadow-lift focus-within:ring-blue/25 transition-[box-shadow,translate] duration-300 ease-(--ease-out-quart) focus-within:ring-3 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("type-display text-display-xs text-balance", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-ink-soft on-night:text-white/75", className)}
      {...props}
    />
  );
}

export { Card, CardTitle, CardDescription };
