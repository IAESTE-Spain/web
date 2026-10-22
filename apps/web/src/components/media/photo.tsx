import type { CSSProperties } from "react";
import Image from "next/image";

import { cn } from "@iaeste/ui/lib/utils";

import type { Media } from "@/lib/content";

interface PhotoProps {
  image?: Media;
  /** Sizes attribute for responsive loading; required with real images. */
  sizes: string;
  className?: string;
  /** On the frame, e.g. an `aspectRatio` taken from the image. */
  style?: CSSProperties;
  imageClassName?: string;
  priority?: boolean;
  /** Text for the placeholder when there is no image, e.g. initials. */
  monogram?: string;
  /** Shown to screen readers when there is no image. */
  placeholderLabel?: string;
  tone?: "night" | "paper";
}

/**
 * A photo that fills its parent (give the parent a size or aspect ratio).
 * Without an image it renders a deliberate placeholder frame, so layouts keep
 * their proportions until real photography arrives.
 */
export function Photo({
  image,
  sizes,
  className,
  style,
  imageClassName,
  priority,
  monogram,
  placeholderLabel,
  tone = "night",
}: PhotoProps) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden", className)} style={style}>
        <Image
          src={image.url}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
          style={
            image.focalPoint
              ? {
                  objectPosition: `${String(image.focalPoint.x)}% ${String(image.focalPoint.y)}%`,
                }
              : undefined
          }
        />
      </div>
    );
  }

  return (
    <div
      role={placeholderLabel ? "img" : undefined}
      aria-label={placeholderLabel}
      aria-hidden={placeholderLabel ? undefined : true}
      style={style}
      className={cn(
        "relative overflow-hidden",
        tone === "night"
          ? "bg-[radial-gradient(120%_80%_at_80%_0%,var(--blue)_0%,var(--navy)_40%,var(--night)_85%)]"
          : "bg-[radial-gradient(120%_80%_at_80%_0%,var(--sky-tint)_0%,var(--line)_55%,var(--paper-deep)_100%)]",
        className,
      )}
    >
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,oklch(0.742_0.112_244/0.16))]" />
      {monogram ? (
        <span
          className={cn(
            "absolute right-[6%] bottom-[2%] text-[clamp(4rem,18vw,9rem)] leading-none font-light tracking-tight select-none",
            tone === "night" ? "text-white/12" : "text-navy/10",
          )}
        >
          {monogram}
        </span>
      ) : null}
    </div>
  );
}

/** Initials for a personal name; empty for longer descriptive names. */
export function initials(name: string): string {
  const words = name.split(/\s+/).filter((part) => /^\p{Lu}/u.test(part));
  if (words.length === 0 || words.length > 2) return "";
  return words
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}
