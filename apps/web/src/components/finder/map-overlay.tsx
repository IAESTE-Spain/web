"use client";

import { LoaderCircleIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

import type { MapArea } from "./finder-map";
import type { Committee } from "@/lib/content";
import { CommitteeCard } from "./committee-card";

/** Everything drawn over the map: status, the area switch and the card. */
export function MapOverlay({
  status,
  area,
  onArea,
  selected,
  onClose,
  cardLabels,
}: {
  status: "idle" | "loading" | "ready" | "failed";
  area: MapArea;
  onArea: (area: MapArea) => void;
  selected: Committee | null;
  onClose: () => void;
  cardLabels: { universities: string; instagram: string };
}) {
  const t = useTranslations("Finder");

  return (
    <>
      {status === "loading" ? (
        <p
          role="status"
          className="bg-card/90 text-ink-soft shadow-soft absolute top-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium"
        >
          <LoaderCircleIcon aria-hidden className="size-4 animate-spin" />
          {t("mapLoading")}
        </p>
      ) : null}
      {status === "failed" ? (
        <p
          role="status"
          className="bg-card text-ink shadow-soft absolute inset-x-4 top-4 rounded-lg p-4 text-sm"
        >
          {t("mapError")}
        </p>
      ) : null}

      {status === "ready" ? (
        <div className="bg-card/95 shadow-soft absolute top-4 left-4 flex rounded-full p-1 backdrop-blur-sm">
          {(["mainland", "canaries"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={area === option}
              onClick={() => {
                onArea(option);
              }}
              className="text-ink-soft hover:text-navy aria-pressed:bg-navy h-8 rounded-full px-3.5 text-sm font-semibold transition-colors aria-pressed:text-white"
            >
              {option === "mainland" ? t("peninsula") : t("canaries")}
            </button>
          ))}
        </div>
      ) : null}

      <div
        aria-live="polite"
        className="pointer-events-none absolute inset-x-3 bottom-3 sm:right-auto sm:bottom-4 sm:left-4 sm:w-[22rem]"
      >
        {selected && status === "ready" ? (
          <div
            className={cn(
              "bg-card shadow-lift pointer-events-auto relative rounded-lg p-5 pr-12",
              "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300",
            )}
          >
            <CommitteeCard
              committee={selected}
              labels={cardLabels}
              headingLevel="h3"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={t("close")}
              className="text-ink-soft hover:bg-paper-deep hover:text-ink absolute top-3 right-3 grid size-9 place-items-center rounded-full transition-colors"
            >
              <XIcon aria-hidden className="size-4.5" />
            </button>
          </div>
        ) : null}
      </div>
    </>
  );
}
