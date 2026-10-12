"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import type { Feature, FeatureCollection, MultiPolygon, Point } from "geojson";
import type {
  ExpressionSpecification,
  LngLatBoundsLike,
  StyleSpecification,
} from "maplibre-gl";
import { useEffect, useRef } from "react";
import {
  getVersion,
  Map as MapLibre,
  NavigationControl,
  setWorkerUrl,
} from "maplibre-gl";

import { track } from "@/lib/analytics";
import { MAP_COLOURS } from "@/lib/geo/map-style";

/** Written by `scripts/generate-geo.ts`. */
type World = FeatureCollection<
  MultiPolygon,
  { code?: string; box?: [number, number, number, number]; dot?: number[] }
>;

export interface MapFocus {
  /** The country to frame; none for the whole world. */
  code?: string;
  /** Bumped on every request, so asking for the same country twice works. */
  at: number;
}

const WORLD: LngLatBoundsLike = [-168, -56, 180, 76];

function worldStyle(world: World, codes: string[]): StyleSpecification {
  const withStories: ExpressionSpecification = [
    "in",
    ["get", "code"],
    ["literal", codes],
  ];
  const dots: Feature<Point, { code: string }>[] = world.features.flatMap(
    ({ properties: { code, dot } }) =>
      code && dot && codes.includes(code)
        ? [
            {
              type: "Feature",
              properties: { code },
              geometry: { type: "Point", coordinates: dot },
            },
          ]
        : [],
  );

  return {
    version: 8,
    sources: {
      world: { type: "geojson", data: world },
      dots: {
        type: "geojson",
        data: { type: "FeatureCollection", features: dots },
      },
    },
    // No background layer: the canvas stays transparent, so the sea is the
    // page itself. Grey land with white borders, like the Spain map.
    layers: [
      {
        id: "land",
        type: "fill",
        source: "world",
        paint: { "fill-color": MAP_COLOURS.regions },
      },
      {
        id: "stories",
        type: "fill",
        source: "world",
        filter: withStories,
        paint: { "fill-color": MAP_COLOURS.coast },
      },
      {
        id: "borders",
        type: "line",
        source: "world",
        paint: { "line-color": MAP_COLOURS.land, "line-width": 0.6 },
      },
      // Countries too small to see at world scale, until zoomed in on.
      {
        id: "dots",
        type: "circle",
        source: "dots",
        maxzoom: 4,
        paint: {
          "circle-color": MAP_COLOURS.coast,
          "circle-radius": 5,
          "circle-stroke-color": MAP_COLOURS.land,
          "circle-stroke-width": 1.5,
        },
      },
    ],
  };
}

/**
 * The world with the countries that have stories filled in. After every
 * move it reports which of them are in view; a click on one, or `focus`,
 * frames it. Ctrl or two fingers move it, so it never traps the page's
 * scroll.
 */
export default function ExperienceWorldMap({
  codes,
  focus,
  onView,
  onReady,
  onFail,
  labels,
}: {
  codes: string[];
  focus: MapFocus;
  onView: (codes: string[]) => void;
  onReady: () => void;
  onFail: () => void;
  labels: {
    region: string;
    zoomIn: string;
    zoomOut: string;
    ctrlZoom: string;
    cmdZoom: string;
    twoFingers: string;
  };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const showRef = useRef<((code?: string) => void) | null>(null);
  const callbacks = useRef({ onView, onReady, onFail });
  useEffect(() => {
    callbacks.current = { onView, onReady, onFail };
  });

  // Create the map once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    setWorkerUrl(`/vendor/maplibre/${getVersion()}/maplibre-gl-worker.mjs`);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const request = new AbortController();
    let map: MapLibre | undefined;

    fetch("/geo/world.json", { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`world.json: ${response.status}`);
        return response.json() as Promise<World>;
      })
      .then((world) => {
        const boxes = new Map(
          world.features.flatMap(({ properties: { code, box } }) =>
            code && box ? [[code, box] as const] : [],
          ),
        );
        const m = new MapLibre({
          container,
          style: worldStyle(world, codes),
          bounds: WORLD,
          maxZoom: 6,
          renderWorldCopies: false,
          cooperativeGestures: true,
          attributionControl: false,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          locale: {
            "NavigationControl.ZoomIn": labels.zoomIn,
            "NavigationControl.ZoomOut": labels.zoomOut,
            "CooperativeGesturesHandler.WindowsHelpText": labels.ctrlZoom,
            "CooperativeGesturesHandler.MacHelpText": labels.cmdZoom,
            "CooperativeGesturesHandler.MobileHelpText": labels.twoFingers,
          },
        });
        map = m;
        m.touchZoomRotate.disableRotation();
        m.addControl(
          new NavigationControl({ showCompass: false }),
          "bottom-right",
        );
        m.getCanvas().setAttribute("aria-label", labels.region);

        showRef.current = (code) => {
          const box = code ? boxes.get(code) : undefined;
          m.fitBounds(box ?? WORLD, {
            padding: 40,
            maxZoom: 6,
            duration: reduceMotion ? 0 : 900,
          });
        };
        m.on("load", () => {
          // The opening view is the whole world: no zooming out past it.
          m.setMinZoom(m.getZoom());
          callbacks.current.onReady();
        });
        // `idle` comes once a move has ended and its tiles are drawn, so
        // the query sees what is actually on screen. Countries the map has
        // no shape for cannot be seen, so they always count as in view.
        m.on("idle", () => {
          const inView = m
            .queryRenderedFeatures({ layers: ["stories", "dots"] })
            .map((feature) => String(feature.properties.code))
            .concat(codes.filter((code) => !boxes.has(code)));
          callbacks.current.onView([...new Set(inView)].sort());
        });
        for (const layer of ["stories", "dots"]) {
          m.on("click", layer, (event) => {
            const code = String(event.features?.[0]?.properties.code);
            showRef.current?.(code);
            track("experiences-filter", { country: code });
          });
          m.on("mouseenter", layer, () => {
            m.getCanvas().style.cursor = "pointer";
          });
          m.on("mouseleave", layer, () => {
            m.getCanvas().style.cursor = "";
          });
        }
        m.on("error", (event) => {
          if (!m.loaded()) callbacks.current.onFail();
          console.error(event.error);
        });
      })
      .catch((error: unknown) => {
        if (request.signal.aborted) return;
        console.error(error);
        callbacks.current.onFail();
      });

    return () => {
      request.abort();
      map?.remove();
      showRef.current = null;
    };
    // The countries and labels are fixed for the page's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (focus.at > 0) showRef.current?.(focus.code);
  }, [focus]);

  // MapLibre's stylesheet sets `position: relative` on the container, so it
  // takes its size from the frame around it.
  return <div ref={containerRef} className="h-full w-full" />;
}
