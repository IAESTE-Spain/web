import type { ComponentProps, ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import { Container } from "./container";

/**
 * A light page section: a background tone and the page column with the
 * standard vertical rhythm. Dark sections use `NightBand`.
 */
export function Section({
  tone = "paper",
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<"section"> & {
  tone?: "paper" | "paper-deep";
  size?: "default" | "compact";
}) {
  return (
    <section
      className={cn(tone === "paper-deep" && "bg-paper-deep", className)}
      {...props}
    >
      <Container
        className={size === "default" ? "py-section" : "py-12 lg:py-16"}
      >
        {children}
      </Container>
    </section>
  );
}

/**
 * The heading of a section: an optional eyebrow, the title in the display
 * face, and a lead. Colours follow the surface, so it reads navy on paper and
 * white on a night band without being told.
 */
export function SectionHeading({
  id,
  title,
  lead,
  eyebrow,
  size = "md",
  as: Tag = "h2",
  className,
  children,
}: {
  id?: string;
  title: string;
  lead?: string;
  eyebrow?: string;
  /** `split` is for a heading beside its content: full size on phones, smaller while the column beside the content is narrow. */
  size?: "md" | "sm" | "split";
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  /** Actions or meta under the lead. */
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="text-blue-strong on-night:text-sky mb-3 text-sm font-semibold">
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className={cn(
          "type-display text-navy on-night:text-white",
          {
            md: "text-display-sm lg:text-display-md",
            sm: "text-display-xs lg:text-display-sm",
            split: "text-display-sm md:text-display-xs lg:text-display-sm",
          }[size],
        )}
      >
        {title}
      </Tag>
      {lead ? (
        <p className="text-lead text-ink-soft on-night:text-white/80 mt-4">
          {lead}
        </p>
      ) : null}
      {children ? <div className="mt-7">{children}</div> : null}
    </div>
  );
}
