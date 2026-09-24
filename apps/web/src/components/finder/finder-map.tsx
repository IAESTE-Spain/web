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
import {
  CANARIES_BOUNDS,
  finderMapStyle,
  MAINLAND_BOUNDS,
  MAX_BOUNDS,
} from "@/lib/geo/map-style";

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

const PIN_CLASS =
  "group/pin flex cursor-pointer items-center gap-2 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-blue/40";
const DOT_CLASS =
  "size-4 shrink-0 rounded-full border-[2.5px] border-white bg-navy shadow-[0_0_0_6px_oklch(0.72_0.11_245/0.35)] transition-transform duration-200 ease-(--ease-out-expo) group-hover/pin:scale-125 group-aria-pressed/pin:scale-125 group-aria-pressed/pin:bg-blue-strong";
const LABEL_CLASS =
  "rounded-full bg-white px-2.5 py-1 text-sm font-bold whitespace-nowrap text-ink shadow-soft transition-colors group-hover/pin:text-navy group-aria-pressed/pin:bg-navy group-aria-pressed/pin:text-white";

/** A committee pin: a button, so it is reachable and named for everyone. */
function pinElement(committee: Committee, label: string) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = PIN_CLASS;
  button.setAttribute("aria-label", label);
  const dot = document.createElement("span");
  dot.className = DOT_CLASS;
  const text = document.createElement("span");
  text.className = LABEL_CLASS;
  text.textContent = committee.city;
  text.setAttribute("aria-hidden", "true");
  button.append(dot, text);
  return button;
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
    for (const committee of committees) {
      if (markers.has(committee.id)) continue;
      const el = pinElement(committee, labels.pin(committee.city));
      el.addEventListener("click", (event) => {
        event.stopPropagation();
        callbacks.current.onSelect(committee.id);
      });
      const marker = new Marker({
        element: el,
        anchor: "left",
        offset: [-8, 0],
      })
        .setLngLat([committee.lng, committee.lat])
        .addTo(map);
      markers.set(committee.id, { marker, el });
    }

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

  return <div ref={containerRef} className="absolute inset-0" />;
}
