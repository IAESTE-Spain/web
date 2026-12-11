import { MapPinIcon, PlaneIcon } from "lucide-react";

import { cn } from "@iaeste/ui/lib/utils";

import type { Experience } from "@/lib/content";
import { initials, Photo } from "../media/photo";
import { DocLink } from "./doc-link";

/**
 * Quotes get one size and are clamped to the same number of lines, so every
 * card matches; a quote longer than this is likely cut at the narrowest card
 * width (CSS can't report a clamp), so it gets the read-more cue.
 */
const CLAMP_FROM = 140;

/**
 * A first-person story: portrait, the quote over it, who said it and where.
 * Works on paper and on night bands. `committee` names the person's
 * committee, for lists that mix several; `away` is the story's URL when it
 * belongs to another site.
 */
export function ExperienceCard({
  experience,
  tone = "night",
  sizes,
  className,
  placeholderLabel,
  readMoreLabel,
  committee,
  away,
}: {
  experience: Experience;
  tone?: "night" | "paper";
  sizes: string;
  className?: string;
  placeholderLabel: string;
  readMoreLabel: string;
  committee?: string;
  away?: string | null;
}) {
  const PlaceIcon = experience.kind === "volunteer" ? MapPinIcon : PlaneIcon;
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
        <Photo
          image={experience.photo}
          sizes={sizes}
          monogram={initials(experience.person)}
          placeholderLabel={experience.photo ? undefined : placeholderLabel}
          className="absolute inset-0 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,oklch(0.2_0.05_238/0.92)_100%)]"
        />
        <blockquote className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="type-statement line-clamp-6 text-[clamp(1.1875rem,1.05rem+0.4vw,1.375rem)] leading-[1.15]">
            “{experience.quote}”
          </p>
          {experience.quote.length > CLAMP_FROM ? (
            <p
              aria-hidden
              className="mt-2 text-sm font-bold underline decoration-white/50 underline-offset-4"
            >
              {readMoreLabel}
            </p>
          ) : null}
        </blockquote>
      </div>
      <h3 className="mt-4 text-lg leading-snug font-bold">
        <DocLink
          route="/experiences/[slug]"
          slug={experience.slug}
          away={away}
          className={cn(
            "after:absolute after:inset-0 after:rounded-lg",
            tone === "night" ? "text-white" : "text-ink",
          )}
        >
          {experience.person}
        </DocLink>
      </h3>
      <p
        className={cn(
          "text-sm",
          tone === "night" ? "text-white/70" : "text-ink-soft",
        )}
      >
        {experience.role ?? experience.degree}
      </p>
      <p
        className={cn(
          "inline-flex items-center gap-1.5 text-sm",
          tone === "night" ? "text-white/70" : "text-ink-soft",
        )}
      >
        <PlaceIcon
          aria-hidden
          className={cn(
            "size-3.5 shrink-0",
            tone === "night" ? "text-sky" : "text-blue-strong",
          )}
        />
        {[experience.city, experience.country].filter(Boolean).join(", ")}
      </p>
      {committee ? (
        <p
          className={cn(
            "mt-1 text-sm font-semibold",
            tone === "night" ? "text-sky" : "text-blue-strong",
          )}
        >
          {committee}
        </p>
      ) : null}
    </article>
  );
}
