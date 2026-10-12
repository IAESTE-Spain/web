"use client";

import type { ReactNode } from "react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { MapIcon, MapPinIcon, SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import type { MapArea } from "./finder-map";
import type { Committee } from "@/lib/content";
import type { FinderQuery } from "@/lib/finder";
import { track } from "@/lib/analytics";
import { filterCommittees } from "@/lib/finder";
import { MAP_COLOURS } from "@/lib/geo/map-style";
import { NativeSelect } from "../leads/fields";
import { SectionHeading } from "../sections/section";
import { CommitteeCard } from "./committee-card";
import { MapOverlay } from "./map-overlay";
import { MissingCity } from "./missing-city";

const FinderMap = dynamic(() => import("./finder-map"), { ssr: false });

type MapStatus = "idle" | "loading" | "ready" | "failed";

/** `true` once hydrated, `false` in the server render. */
const subscribeNothing = () => () => undefined;

/**
 * The committee finder: a search form and list that work without
 * JavaScript, and an interactive map that loads when it comes into view.
 * On small screens the list comes first and the map is one tap away.
 */
export function CommitteeFinder({
  committees,
  regions,
  initialQuery,
  staticMap,
}: {
  committees: Committee[];
  regions: string[];
  initialQuery: FinderQuery;
  /** The server-drawn map, shown until the interactive one is ready. */
  staticMap: ReactNode;
}) {
  const t = useTranslations("Finder");
  const [q, setQ] = useState(initialQuery.q ?? "");
  const [region, setRegion] = useState(initialQuery.region ?? "");
  const [view, setView] = useState<"list" | "map">("list");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [area, setArea] = useState<MapArea>("mainland");
  const [mapStatus, setMapStatus] = useState<MapStatus>("idle");
  const hydrated = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const trackedQuery = useRef(initialQuery.q?.trim() ?? "");

  const results = useMemo(
    () => filterCommittees(committees, { q, region }),
    [committees, q, region],
  );
  const selected = results.find((c) => c.id === selectedId) ?? null;

  // Keep the URL shareable as the filters change.
  useEffect(() => {
    if (!hydrated) return;
    const url = new URL(window.location.href);
    for (const [key, value] of [
      ["q", q.trim()],
      ["region", region],
    ] as const) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(window.history.state, "", url);
  }, [hydrated, q, region]);

  // Load MapLibre only once the map panel is on screen.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || mapStatus !== "idle") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setMapStatus("loading");
      },
      { rootMargin: "200px" },
    );
    observer.observe(panel);
    return () => {
      observer.disconnect();
    };
  }, [mapStatus, view]);

  const labels = useMemo(
    () => ({
      region: t("mapLabel"),
      pin: (city: string) => t("committeeOn", { city }),
      zoomIn: t("zoomIn"),
      zoomOut: t("zoomOut"),
    }),
    [t],
  );
  const cardLabels = {
    universities: t("universities"),
    instagram: t("instagram"),
  };

  const select = (id: string | null) => {
    setSelectedId(id);
    const slug = committees.find((c) => c.id === id)?.slug;
    if (slug) track("finder-select", { committee: slug });
  };

  const showOnMap = (id: string) => {
    select(id);
    setView("map");
    if (!window.matchMedia("(min-width: 64rem)").matches) {
      panelRef.current?.scrollIntoView({ block: "start" });
    }
  };

  const query = q.trim();

  useEffect(() => {
    if (!query || query === trackedQuery.current) return;
    const timer = setTimeout(() => {
      trackedQuery.current = query;
      track("finder-search", { query, results: results.length });
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [query, results.length]);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <section aria-labelledby="finder-title" className="min-w-0">
        <SectionHeading id="finder-title" title={t("title")} size="sm" />

        <form
          role="search"
          method="get"
          onSubmit={(event) => {
            event.preventDefault();
          }}
          className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="finder-q"
              className="text-ink text-sm font-semibold"
            >
              {t("search")}
            </label>
            <div className="relative">
              <SearchIcon
                aria-hidden
                className="text-ink-soft pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2"
              />
              <Input
                id="finder-q"
                name="q"
                type="search"
                value={q}
                onChange={(event) => {
                  setQ(event.target.value);
                }}
                placeholder={t("searchPlaceholder")}
                autoComplete="off"
                enterKeyHint="search"
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="finder-region"
              className="text-ink text-sm font-semibold"
            >
              {t("region")}
            </label>
            <NativeSelect
              id="finder-region"
              name="region"
              value={region}
              onChange={(event) => {
                setRegion(event.target.value);
                track("finder-region", { region: event.target.value || "all" });
              }}
            >
              <option value="">{t("allRegions")}</option>
              {regions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </NativeSelect>
          </div>
          {/* Without JavaScript the form filters on the server. */}
          <button
            type="submit"
            className={cn(
              "bg-navy h-11 rounded-full px-5 font-semibold text-white sm:col-span-2 sm:justify-self-start",
              hydrated && "hidden",
            )}
          >
            {t("submit")}
          </button>
        </form>

        <div className="border-line mt-8 flex items-center justify-between gap-4 border-b pb-3">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p aria-live="polite" className="text-ink-soft text-sm font-medium">
              {query
                ? t("resultsFor", { count: results.length, query })
                : t("results", { count: results.length })}
            </p>
            {hydrated && (query || region) ? (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setRegion("");
                  setSelectedId(null);
                }}
                className="text-navy text-sm font-semibold underline-offset-3 hover:underline"
              >
                {t("clear")}
              </button>
            ) : null}
          </div>
          {hydrated ? (
            <div
              role="group"
              aria-label={t("viewList") + " / " + t("viewMap")}
              className="bg-paper-deep flex rounded-full p-1 lg:hidden"
            >
              {(["list", "map"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={view === option}
                  onClick={() => {
                    setView(option);
                    track("finder-view", { view: option });
                  }}
                  className="text-ink-soft aria-pressed:bg-card aria-pressed:text-navy aria-pressed:shadow-soft inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors"
                >
                  {option === "map" ? (
                    <MapIcon aria-hidden className="size-4" />
                  ) : null}
                  {option === "list" ? t("viewList") : t("viewMap")}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className={cn(view === "map" && "max-lg:hidden")}>
          {results.length > 0 ? (
            <ul className="divide-line divide-y">
              {results.map((committee) => (
                <li key={committee.id} id={committee.slug} className="py-6">
                  <CommitteeCard
                    committee={committee}
                    labels={cardLabels}
                    action={
                      hydrated ? (
                        <button
                          type="button"
                          onClick={() => {
                            showOnMap(committee.id);
                          }}
                          className="text-ink-soft hover:text-navy inline-flex min-h-6 items-center gap-1.5 underline-offset-3 hover:underline"
                        >
                          <MapPinIcon aria-hidden className="size-4" />
                          {t("showOnMap")}
                        </button>
                      ) : null
                    }
                  />
                </li>
              ))}
            </ul>
          ) : null}
          <MissingCity query={query} empty={results.length === 0} />
        </div>
      </section>

      <div
        ref={panelRef}
        className={cn(
          "relative isolate h-[min(78vh,46rem)] min-h-[28rem] overflow-hidden rounded-xl lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]",
          hydrated && view === "list" && "max-lg:hidden",
        )}
        style={{ backgroundColor: MAP_COLOURS.sea }}
      >
        <div
          aria-hidden={mapStatus === "ready"}
          className={cn(
            "absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-500 sm:p-10",
            mapStatus === "ready" && "pointer-events-none opacity-0",
          )}
        >
          <div className="w-full max-w-xl">{staticMap}</div>
        </div>
        {mapStatus !== "idle" && mapStatus !== "failed" ? (
          <FinderMap
            committees={results}
            selectedId={selectedId}
            area={area}
            onSelect={select}
            onReady={() => {
              setMapStatus("ready");
            }}
            onFail={() => {
              setMapStatus("failed");
              track("map-error", { map: "finder" });
            }}
            labels={labels}
          />
        ) : null}
        <MapOverlay
          status={mapStatus}
          area={area}
          onArea={setArea}
          selected={selected}
          onClose={() => {
            setSelectedId(null);
          }}
          cardLabels={cardLabels}
        />
      </div>
    </div>
  );
}
