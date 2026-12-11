"use client";

import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

/**
 * Buttons that move the `Rail` with the id `rail` back and forth, for people
 * with a mouse. Place it anywhere on the page; it shows only while the rail
 * has more than fits, and never on touch screens, where people swipe.
 */
export function RailArrows({
  rail,
  className,
}: {
  rail: string;
  className?: string;
}) {
  const t = useTranslations("Common");
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = document.getElementById(rail);
    if (!element) return;
    const update = () => {
      const { scrollLeft, clientWidth, scrollWidth } = element;
      // Scroll positions can be fractional, so the ends allow a pixel.
      const start = scrollLeft <= 1;
      const end = scrollLeft + clientWidth >= scrollWidth - 1;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end },
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [rail]);

  const move = (direction: 1 | -1) => {
    const element = document.getElementById(rail);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    element?.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: still ? "instant" : "smooth",
    });
  };

  if (edges.start && edges.end) return null;
  // `aria-disabled`, since a disabled button would drop keyboard focus at the end.
  const button = {
    variant: "outline",
    size: "icon",
    "aria-controls": rail,
    className: "aria-disabled:cursor-default aria-disabled:opacity-40",
  } as const;
  return (
    <div className={cn("flex gap-2 pointer-coarse:hidden", className)}>
      <Button
        {...button}
        aria-label={t("previous")}
        aria-disabled={edges.start}
        onClick={() => {
          move(-1);
        }}
      >
        <ArrowLeftIcon aria-hidden />
      </Button>
      <Button
        {...button}
        aria-label={t("next")}
        aria-disabled={edges.end}
        onClick={() => {
          move(1);
        }}
      >
        <ArrowRightIcon aria-hidden />
      </Button>
    </div>
  );
}
