import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { Media } from "@/lib/content";
import { Photo } from "../media/photo";

/**
 * A full-bleed dark band with an optional photo behind a scrim. Heroes,
 * experiences and calls to action sit on these; text inside is white.
 */
export function NightBand({
  image,
  priority,
  children,
  className,
  scrim = "bottom",
  as: Tag = "section",
  ...props
}: {
  image?: Media;
  priority?: boolean;
  children: ReactNode;
  className?: string;
  /** Where the scrim is darkest, to keep text readable over the photo. */
  scrim?: "bottom" | "left" | "even" | "wash";
  as?: "section" | "div" | "header";
  "aria-labelledby"?: string;
}) {
  return (
    <Tag
      className={cn(
        "on-night bg-night relative isolate overflow-clip",
        className,
      )}
      {...props}
    >
      <Photo
        image={image}
        priority={priority}
        sizes="100vw"
        className="absolute inset-0 -z-10"
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          scrim === "bottom" &&
            "bg-[linear-gradient(180deg,oklch(0.2_0.05_238/0.55)_0%,oklch(0.2_0.05_238/0.35)_35%,oklch(0.2_0.05_238/0.92)_100%)]",
          scrim === "left" &&
            "bg-[linear-gradient(90deg,oklch(0.2_0.05_238/0.94)_0%,oklch(0.2_0.05_238/0.7)_50%,oklch(0.2_0.05_238/0.25)_100%)]",
          scrim === "even" && "bg-night/70",
          scrim === "wash" && "bg-wash",
        )}
      />
      {children}
    </Tag>
  );
}
