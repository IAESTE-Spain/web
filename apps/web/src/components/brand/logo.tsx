import Image from "next/image";

import { cn } from "@iaeste/ui/lib/utils";

import type { Media } from "@/lib/content";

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

/** Height of a committee's logo where the signature would be, in pixels. */
const MARK_HEIGHT = 40;

/**
 * The site's mark in the header and the menu: a committee's own logo for
 * night surfaces when it has one, otherwise the signature.
 */
export function SiteMark({
  country,
  logo,
  name,
}: {
  country: string;
  logo?: Media;
  /** The committee's name, the logo's text alternative. */
  name: string;
}) {
  if (!logo) return <Signature country={country} />;
  return (
    <Image
      src={logo.url}
      alt={name}
      width={Math.round((MARK_HEIGHT * logo.width) / logo.height)}
      height={MARK_HEIGHT}
      priority
      className="h-9 w-auto max-w-[45vw] object-contain object-left sm:h-10"
    />
  );
}
