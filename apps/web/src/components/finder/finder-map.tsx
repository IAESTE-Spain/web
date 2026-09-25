"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import { useEffect, useRef } from "react";
import {
  AttributionControl,
  getVersion,
  LngLatBounds,
  Map as MapLibre,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from "maplibre-gl";

import type { Committee } from "@/lib/content";
import type { LabelSide } from "@/lib/geo/network";
import {
  CANARIES_BOUNDS,
  finderMapStyle,
  MAINLAND_BOUNDS,
  MAX_BOUNDS,
} from "@/lib/geo/map-style";
import { labelSides } from "@/lib/geo/network";

export type MapArea = "mainland" | "canaries";

export interface FinderMapProps {
  committees: Committee[];
  selectedId: string | null;
  area: MapArea;
  onSelect: (id: string | null) => void;
  onReady: () => void;
  onFail: () => void;
  labels: {
    region: string;
    pin: (city: string) => string;
    zoomIn: string;
    zoomOut: string;
  };
}

const PADDING = { top: 56, bottom: 56, left: 40, right: 40 };

// The same tag as on the home page map: the name in navy, a notch pointing
// at the city, the blue when hovered or selected.
const TAG_CLASS =
  "relative block cursor-pointer rounded-full bg-navy px-3 py-1.5 text-sm font-bold whitespace-nowrap text-white shadow-soft transition-colors outline-none hover:bg-blue-strong focus-visible:ring-3 focus-visible:ring-blue/40 aria-pressed:bg-blue-strong before:absolute before:top-1/2 before:size-2.5 before:-translate-y-1/2 before:rotate-45 before:rounded-[2px] before:bg-inherit";
const SIDE_CLASS: Record<LabelSide, string> = {
  right: "before:-left-[5px]",
  left: "before:-right-[5px]",
};

/** A committee tag: a button, so it is reachable and named for everyone. */
function tagElement(committee: Committee, label: string, side: LabelSide) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `${TAG_CLASS} ${SIDE_CLASS[side]}`;
  button.setAttribute("aria-label", label);
  button.textContent = committee.city;
  return button;
}

/**
 * Which side of its city each tag goes, worked out once on a flat sketch of
 * Spain at the opening zoom (about 48px per degree), so that Zaragoza's tag
 * does not run into Lleida's.
 */
function tagSides(committees: Committee[]): LabelSide[] {
  const scale = 48;
  return labelSides(
    committees.map((c) => [
      (c.lng - MAINLAND_BOUNDS[0][0]) * scale,
      (MAINLAND_BOUNDS[1][1] - c.lat) * scale,
    ]),
    {
      width: (MAINLAND_BOUNDS[1][0] - MAINLAND_BOUNDS[0][0]) * scale,
      labelWidth: 100,
    },
  );
}

function boundsOf(committees: Committee[]): LngLatBounds | null {
  if (committees.length === 0) return null;
  return committees.reduce(
    (bounds, c) => bounds.extend([c.lng, c.lat]),
    new LngLatBounds([committees[0]?.lng ?? 0, committees[0]?.lat ?? 0]),
  );
}

/**
 * The interactive committee map. Loaded only when the map comes into view:
 * MapLibre is large, and the list next to it already has every detail.
 */
export default function FinderMap({
  committees,
  selectedId,
  area,
  onSelect,
  onReady,
  onFail,
  labels,
}: FinderMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibre | null>(null);
  const markersRef = useRef(
    new Map<string, { marker: Marker; el: HTMLElement }>(),
  );
  const shownRef = useRef<string | null>(null);
  const callbacks = useRef({ onSelect, onReady, onFail });
  useEffect(() => {
    callbacks.current = { onSelect, onReady, onFail };
  });

  // Create the map once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    setWorkerUrl(`/vendor/maplibre/${getVersion()}/maplibre-gl-worker.mjs`);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const map = new MapLibre({
      container,
      style: finderMapStyle("/geo/spain.json"),
      bounds: MAINLAND_BOUNDS,
      fitBoundsOptions: { padding: PADDING },
      maxBounds: MAX_BOUNDS,
      minZoom: 3.5,
      maxZoom: 10,
      renderWorldCopies: false,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      fadeDuration: reduceMotion ? 0 : 300,
      locale: {
        "NavigationControl.ZoomIn": labels.zoomIn,
        "NavigationControl.ZoomOut": labels.zoomOut,
      },
    });
    map.touchZoomRotate.disableRotation();
    map.addControl(
      new NavigationControl({ showCompass: false }),
      "bottom-right",
    );
    map.addControl(new AttributionControl({ compact: true }), "bottom-left");
    map.getCanvas().setAttribute("aria-label", labels.region);
    map.on("load", () => {
      callbacks.current.onReady();
    });
    map.on("error", (event) => {
      if (!map.loaded()) callbacks.current.onFail();
      console.error(event.error);
    });
    map.on("click", () => {
      callbacks.current.onSelect(null);
    });
    mapRef.current = map;

    const markers = markersRef.current;
    return () => {
      markers.clear();
      map.remove();
      mapRef.current = null;
    };
    // The labels are fixed for the page's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep one pin per committee in the current results.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const markers = markersRef.current;
    const wanted = new Set(committees.map((c) => c.id));

    for (const [id, { marker }] of markers) {
      if (!wanted.has(id)) {
        marker.remove();
        markers.delete(id);
      }
    }
    const sides = tagSides(committees);
    committees.forEach((committee, index) => {
      if (markers.has(committee.id)) return;
      const side = sides[index] ?? "right";
      const el = tagElement(committee, labels.pin(committee.city), side);
      el.addEventListener("click", (event) => {
        event.stopPropagation();
        callbacks.current.onSelect(committee.id);
      });
      // A tag on the right of its city is anchored by its left edge.
      const marker = new Marker({
        element: el,
        anchor: side === "right" ? "left" : "right",
        offset: [side === "right" ? 6 : -6, 0],
      })
        .setLngLat([committee.lng, committee.lat])
        .addTo(map);
      markers.set(committee.id, { marker, el });
    });

    // Frame the results when they change, but not on first load: the map
    // opens on the whole Peninsula.
    const key = [...wanted].join(",");
    if (shownRef.current !== null && shownRef.current !== key) {
      const bounds = boundsOf(committees);
      if (bounds) {
        map.fitBounds(bounds, { padding: PADDING, maxZoom: 7, duration: 600 });
      }
    }
    shownRef.current = key;
  }, [committees, labels]);

  // Show which pin is selected and bring it into view.
  useEffect(() => {
    const map = mapRef.current;
    for (const [id, { el }] of markersRef.current) {
      el.setAttribute("aria-pressed", String(id === selectedId));
      el.parentElement?.style.setProperty(
        "z-index",
        id === selectedId ? "2" : "",
      );
    }
    const selected = committees.find((c) => c.id === selectedId);
    if (map && selected) {
      map.easeTo({
        center: [selected.lng, selected.lat],
        zoom: Math.max(map.getZoom(), 6),
        padding: { ...PADDING, bottom: 220 },
        duration: 600,
      });
    }
  }, [selectedId, committees]);

  // Jump between the Peninsula and the Canary Islands.
  const areaRef = useRef(area);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || areaRef.current === area) return;
    areaRef.current = area;
    map.fitBounds(area === "canaries" ? CANARIES_BOUNDS : MAINLAND_BOUNDS, {
      padding: PADDING,
      duration: 800,
    });
  }, [area]);

  // MapLibre's stylesheet sets `position: relative` on the container and
  // wins over utilities, so the container takes its size from the panel
  // rather than from `inset-0`.
  return <div ref={containerRef} className="h-full w-full" />;
}
