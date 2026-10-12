"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import dynamic from "next/dynamic";
import { LoaderCircleIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { MapFocus } from "./experience-world-map";
import type { ExperienceCountry } from "@/lib/experience-countries";
import { track } from "@/lib/analytics";

const WorldMap = dynamic(() => import("./experience-world-map"), {
  ssr: false,
});

/**
 * The stories under a world map that decides which of them are listed:
 * those from the countries in view. The country buttons frame a country,
 * or the whole world again. Until the map is ready, and without
 * JavaScript, every story is listed.
 */
export function ExperienceExplorer({
  countries,
  items,
}: {
  countries: ExperienceCountry[];
  items: { id: string; country?: string; card: ReactNode }[];
}) {
  const t = useTranslations();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [inView, setInView] = useState<string[] | null>(null);
  const [focus, setFocus] = useState<MapFocus>({ at: 0 });

  const shown = inView
    ? items.filter((item) => item.country && inView.includes(item.country))
    : items;
  const wholeWorld =
    !inView || countries.every((country) => inView.includes(country.code));
  const chips = [
    { code: undefined, name: t("Common.wholeWorld"), count: items.length },
    ...countries,
  ];

  return (
    <>
      <div className="relative h-80 sm:h-[26rem] lg:h-[32rem]">
        {status === "failed" ? (
          <p
            role="status"
            className="bg-card text-ink shadow-soft absolute inset-x-4 top-4 rounded-lg p-4 text-sm"
          >
            {t("Finder.mapError")}
          </p>
        ) : (
          <WorldMap
            codes={countries.map((country) => country.code)}
            focus={focus}
            onView={(codes) => {
              setInView((current) =>
                current?.join() === codes.join() ? current : codes,
              );
            }}
            onReady={() => {
              setStatus("ready");
            }}
            onFail={() => {
              setStatus("failed");
              track("map-error", { map: "experiences" });
            }}
            labels={{
              region: t("Common.experiencesMap"),
              zoomIn: t("Finder.zoomIn"),
              zoomOut: t("Finder.zoomOut"),
              ctrlZoom: t("Common.mapCtrlZoom"),
              cmdZoom: t("Common.mapCmdZoom"),
              twoFingers: t("Common.mapTwoFingers"),
            }}
          />
        )}
        {status === "loading" ? (
          <p
            role="status"
            className="bg-card/90 text-ink-soft shadow-soft absolute top-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium"
          >
            <LoaderCircleIcon aria-hidden className="size-4 animate-spin" />
            {t("Finder.mapLoading")}
          </p>
        ) : null}
      </div>

      <ul
        aria-label={t("Common.countriesWithExperiences")}
        className="mt-6 flex flex-wrap gap-2"
      >
        {chips.map(({ code, name, count }) => {
          const active = code
            ? !wholeWorld && inView.includes(code)
            : wholeWorld;
          return (
            <li key={code ?? ""}>
              <Button
                type="button"
                variant={active ? "default" : "outline"}
                size="sm"
                aria-pressed={active}
                disabled={status !== "ready"}
                onClick={() => {
                  setFocus((current) => ({ code, at: current.at + 1 }));
                  track("experiences-filter", { country: code ?? "all" });
                }}
              >
                {name}
                <span className="tabular-nums opacity-60">{count}</span>
              </Button>
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="text-ink-soft mt-12 text-sm">
        {t("Common.experiencesInView", { count: shown.length })}
      </p>
      <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <li key={item.id}>{item.card}</li>
        ))}
      </ul>
    </>
  );
}
