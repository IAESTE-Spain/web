import type { FeatureCollection, MultiPolygon } from "geojson";
import { geoEqualEarth, geoPath } from "d3-geo";

import data from "./data/world.json";

const world = data as FeatureCollection<MultiPolygon, { code?: string }>;

// Whole pixels on a 1000-wide drawing: a third less markup than one decimal.
const path = geoPath(geoEqualEarth().fitWidth(1000, world)).digits(0);
const [, [width, height]] = path.bounds(world);

// The geography never changes between requests: project it once per server.
const countries = world.features.map((country) => ({
  code: country.properties.code,
  d: path(country) ?? "",
  area: path.area(country),
  centre: path.centroid(country),
}));

/**
 * The world in an Equal Earth projection, as SVG path data: `land` is every
 * country not in `codes`, drawn as one path, and `highlighted` has one entry
 * per code. `small` marks a country too small to see or tap (Malta,
 * Singapore), which the map draws as a dot at `centre`.
 */
export function worldMap(codes: readonly string[]) {
  const wanted = new Set(codes);
  return {
    width: Math.ceil(width),
    height: Math.ceil(height),
    land: countries
      .filter((country) => !country.code || !wanted.has(country.code))
      .map((country) => country.d)
      .join(""),
    highlighted: countries
      .filter((country) => country.code && wanted.has(country.code))
      .map(({ code = "", d, area, centre }) => ({
        code,
        d,
        centre,
        small: area < 40,
      })),
  };
}
