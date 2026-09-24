import { cn } from "@iaeste/ui/lib/utils";

import type { Experience } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { initials, Photo } from "../media/photo";

/**
 * A first-person story: portrait, the quote over it, and who said it.
 * Works on paper and on night bands.
 */
export function ExperienceCard({
  experience,
  tone = "night",
  sizes,
  className,
  placeholderLabel,
}: {
  experience: Experience;
  tone?: "night" | "paper";
  sizes: string;
  className?: string;
  placeholderLabel: string;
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
        <blockquote className="type-display absolute inset-x-0 bottom-0 p-6 text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-[1.08] text-white">
          <p>“{experience.quote}”</p>
        </blockquote>
      </div>
      <h3 className="mt-4 text-lg leading-snug font-bold">
        <Link
          href={{
            pathname: "/experiences/[slug]",
            params: { slug: experience.slug },
          }}
          className={cn(
            "after:absolute after:inset-0 after:rounded-lg",
            tone === "night" ? "text-white" : "text-ink",
          )}
        >
          {experience.person}
        </Link>
      </h3>
      <p
        className={cn(
          "text-sm",
          tone === "night" ? "text-white/70" : "text-ink-soft",
        )}
      >
        {experience.role ?? experience.degree}
      </p>
    </article>
  );
}
