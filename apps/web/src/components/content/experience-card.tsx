import { cn } from "@iaeste/ui/lib/utils";

import type { Experience } from "@/lib/content";
import { initials, Photo } from "../media/photo";
import { DocLink } from "./doc-link";

/**
 * Smaller type the longer the quote, so one of up to 240 characters (the
 * CMS limit) still fits over the photo instead of running off its top.
 */
function quoteSize(quote: string) {
  if (quote.length <= 110) {
    return "text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-[1.08]";
  }
  if (quote.length <= 170) {
    return "text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] leading-[1.12]";
  }
  return "text-[clamp(1.0625rem,1rem+0.25vw,1.1875rem)] leading-[1.18]";
}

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
  committee,
  away,
}: {
  experience: Experience;
  tone?: "night" | "paper";
  sizes: string;
  className?: string;
  placeholderLabel: string;
  committee?: string;
  away?: string | null;
}) {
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
        <blockquote
          className={cn(
            "type-display absolute inset-x-0 bottom-0 p-6 text-white",
            quoteSize(experience.quote),
          )}
        >
          <p>“{experience.quote}”</p>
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
          "text-sm",
          tone === "night" ? "text-white/70" : "text-ink-soft",
        )}
      >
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
