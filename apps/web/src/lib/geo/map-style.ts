import type { StyleSpecification } from "maplibre-gl";

import { UNIVERSITY_CITIES } from "./cities";

/**
 * Colours of the finder map. MapLibre paints on a canvas and cannot read CSS
 * custom properties, so these are the theme tokens from
 * `@iaeste/ui/theme.css` converted to sRGB.
 */
export const MAP_COLOURS = {
  sea: "#ebf5fc",
  neighbours: "#f2f0eb",
  land: "#ffffff",
  regions: "#e1e1e1",
  coast: "#0b3d59",
  cities: "#1a1a1a",
} as const;

/** Where the map opens: the Peninsula and the Balearic Islands. */
export const MAINLAND_BOUNDS: [[number, number], [number, number]] = [
  [-9.6, 35.7],
  [4.6, 43.9],
];

export const CANARIES_BOUNDS: [[number, number], [number, number]] = [
  [-18.3, 27.5],
  [-13.3, 29.5],
];

/** How far the map may pan: Spain with a margin, nothing more. */
export const MAX_BOUNDS: [[number, number], [number, number]] = [
  [-24, 24],
  [12, 48],
];

/**
 * A self-contained style: no tiles, fonts or sprites from third parties.
 * The land comes from one GeoJSON file the site serves itself (see
 * `scripts/generate-geo.ts`); labels are HTML markers, so no glyphs either.
 */
export function finderMapStyle(geometryUrl: string): StyleSpecification {
  const kind = (value: string) =>
    ["==", ["get", "kind"], value] as ["==", ["get", string], string];

  return {
    version: 8,
    sources: {
      spain: {
        type: "geojson",
        data: geometryUrl,
        attribution:
          'Natural Earth · <a href="https://www.ign.es" target="_blank" rel="noreferrer">© IGN</a> CC BY 4.0',
      },
      cities: {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: UNIVERSITY_CITIES.map((city) => ({
            type: "Feature",
            properties: { name: city.name },
            geometry: { type: "Point", coordinates: [...city.at] },
          })),
        },
      },
    },
    layers: [
      {
        id: "sea",
        type: "background",
        paint: { "background-color": MAP_COLOURS.sea },
      },
      {
        id: "neighbours",
        type: "fill",
        source: "spain",
        filter: kind("neighbours"),
        paint: { "fill-color": MAP_COLOURS.neighbours },
      },
      {
        id: "land",
        type: "fill",
        source: "spain",
        filter: kind("spain"),
        paint: { "fill-color": MAP_COLOURS.land },
      },
      {
        id: "regions",
        type: "line",
        source: "spain",
        filter: kind("regions"),
        paint: {
          "line-color": MAP_COLOURS.regions,
          "line-width": ["interpolate", ["linear"], ["zoom"], 4, 0.6, 9, 1.4],
        },
      },
      {
        id: "coast",
        type: "line",
        source: "spain",
        filter: kind("spain"),
        paint: {
          "line-color": MAP_COLOURS.coast,
          "line-opacity": 0.3,
          "line-width": ["interpolate", ["linear"], ["zoom"], 4, 0.6, 9, 1.2],
        },
      },
      {
        id: "cities",
        type: "circle",
        source: "cities",
        paint: {
          "circle-color": MAP_COLOURS.cities,
          "circle-opacity": 0.22,
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 2, 9, 4],
        },
      },
    ],
  };
}
