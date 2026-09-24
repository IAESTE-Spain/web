import Image from "next/image";

import { cn } from "@iaeste/ui/lib/utils";

type Tone = "white" | "navy";

/** The IAESTE emblem, unmodified, in white or IAESTE navy. */
export function Emblem({
  tone = "white",
  className,
  priority,
}: {
  tone?: Tone;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/brand/emblem-${tone}.svg`}
      alt=""
      width={602}
      height={647}
      priority={priority}
      unoptimized
      className={cn("h-auto", className)}
    />
  );
}

/** The vertical IAESTE lockup: emblem over wordmark. */
export function Lockup({
  tone = "white",
  className,
  priority,
}: {
  tone?: Tone;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/brand/lockup-${tone}.svg`}
      alt="IAESTE"
      width={740}
      height={884}
      priority={priority}
      unoptimized
      className={cn("h-auto", className)}
    />
  );
}

/**
 * The site signature used in the header and footer: emblem, then the IAESTE
 * wordmark with the country set under it.
 */
export function Signature({
  country,
  tone = "white",
  className,
}: {
  country: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Emblem tone={tone} className="w-9 shrink-0 sm:w-10" priority />
      <span className="flex flex-col leading-none">
        <Image
          src={`/brand/wordmark-${tone}.svg`}
          alt="IAESTE"
          width={710}
          height={177}
          unoptimized
          priority
          className="h-auto w-[5.25rem] sm:w-24"
        />
        <span
          className={cn(
            "mt-0.5 text-[0.8125rem] font-semibold tracking-tight",
            tone === "white" ? "text-white/80" : "text-navy",
          )}
        >
          {country}
        </span>
      </span>
    </span>
  );
}
