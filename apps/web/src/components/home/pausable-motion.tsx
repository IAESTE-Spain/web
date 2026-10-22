"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

/**
 * Holds `.marquee` tracks and the button that stops them. Hover, keyboard
 * focus inside, scrolling out of view and a hidden tab also stop them (see
 * `globals.css`). With reduced motion nothing moves, so the button is not
 * shown.
 */
export function PausableMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const t = useTranslations("Home");
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const Icon = paused ? PlayIcon : PauseIcon;

  // Written to the DOM directly: scrolling should not re-render anything.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-offscreen", !entry?.isIntersecting);
    });
    observer.observe(element);
    const onVisibility = () => {
      element.toggleAttribute("data-hidden", document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("marquee-group", className)}
      data-paused={paused || undefined}
    >
      {children}
      <button
        type="button"
        onClick={() => {
          setPaused(!paused);
        }}
        aria-label={paused ? t("playExperiences") : t("pauseExperiences")}
        className="text-blue-strong hover:bg-sky-tint focus-visible:ring-offset-blue-strong absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 motion-reduce:hidden"
      >
        <Icon aria-hidden className="size-3.5 fill-current" />
      </button>
    </div>
  );
}
