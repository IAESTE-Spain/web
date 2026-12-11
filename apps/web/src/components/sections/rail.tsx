import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

/**
 * A row that scrolls sideways and snaps item by item. It starts in line with
 * the page column and runs to the edge of the screen. No script: it moves by
 * touch, trackpad, its scrollbar, or the arrow keys once focused. Items set
 * their own width and `snap-start`. A mouse wheel does not move it, so a row
 * that scrolls on desktop needs `RailArrows` next to it.
 */
export function Rail({
  id,
  label,
  className,
  children,
}: {
  /** For the `RailArrows` that move it. */
  id?: string;
  /** The accessible name of the scrolling region. */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "rail flex snap-x snap-mandatory scroll-px-(--rail-inset) gap-5 overflow-x-auto px-(--rail-inset) [--rail-inset:max(var(--spacing-gutter),calc((100%_-_var(--container-page))/2_+_var(--spacing-gutter)))] focus-visible:outline-offset-[-3px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
