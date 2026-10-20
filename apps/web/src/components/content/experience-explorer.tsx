"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { LoaderCircleIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import type { MapFocus } from "./experience-world-map";
import type { ExperienceCountry } from "@/lib/experience-countries";
import { track } from "@/lib/analytics";
import { NativeSelect } from "../leads/fields";

const WorldMap = dynamic(() => import("./experience-world-map"), {
  ssr: false,
});

const PAGE_SIZE = 12;
const MAP_AREA = "map";

/**
 * The stories under a world map that decides which of them are listed:
 * those from the countries in view. The country picker frames a country,
 * or the whole world again. Until the map is ready every story is listed.
 * The list renders a page of cards at a time and adds the next as its end
 * nears; the map, the picker and the count always cover every story.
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
  // Tied to the view it was counted for, so moving the map starts again
  // at the first page.
  const [page, setPage] = useState({ view: "", count: PAGE_SIZE });
  const end = useRef<HTMLDivElement>(null);

  const wholeWorld =
    !inView || countries.every((country) => inView.includes(country.code));
  // The picked country while it is still on the map, otherwise the whole
  // world or, after panning or zooming, the part of the map in view.
  const picked = wholeWorld
    ? ""
    : focus.code && inView.includes(focus.code)
      ? focus.code
      : MAP_AREA;
  // A picked country lists only its own stories, not its neighbours' that
  // share the frame.
  const listed = picked && picked !== MAP_AREA ? [picked] : inView;
  const shown = listed
    ? items.filter((item) => item.country && listed.includes(item.country))
    : items;
  const view = listed?.join() ?? "";
  const count = page.view === view ? page.count : PAGE_SIZE;
  const hasMore = count < shown.length;

  useEffect(() => {
    const target = end.current;
    if (!target || !hasMore) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setPage({ view, count: count + PAGE_SIZE });
      },
      { rootMargin: "800px" },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [view, count, hasMore]);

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

      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="flex w-full flex-col gap-2 sm:w-80">
          <label
            htmlFor="experiences-country"
            className="text-ink text-sm font-semibold"
          >
            {t("Common.countriesWithExperiences")}
          </label>
          <NativeSelect
            id="experiences-country"
            value={picked}
            disabled={status !== "ready"}
            onChange={(event) => {
              const code = event.target.value || undefined;
              setFocus((current) => ({ code, at: current.at + 1 }));
              track("experiences-filter", { country: code ?? "all" });
            }}
          >
            <option value="">
              {t("Common.wholeWorld")} ({items.length})
            </option>
            <option value={MAP_AREA} disabled hidden>
              {t("Common.mapArea")}
            </option>
            {countries.map(({ code, name, count }) => (
              <option key={code} value={code}>
                {name} ({count})
              </option>
            ))}
          </NativeSelect>
        </div>
        <p aria-live="polite" className="text-ink-soft text-sm">
          {t("Common.experiencesInView", { count: shown.length })}
        </p>
      </div>
      <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.slice(0, count).map((item) => (
          <li key={item.id}>{item.card}</li>
        ))}
      </ul>
      {hasMore ? <div ref={end} aria-hidden /> : null}
    </>
  );
}
