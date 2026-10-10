/**
 * Builds the map geometry the site ships, from two open datasets:
 *
 * - Natural Earth 1:10m admin-0 countries (public domain), via `world-atlas`:
 *   the outline of Spain (mainland, Balearic and Canary Islands, Ceuta,
 *   Melilla) and the neighbouring coasts for context.
 * - Instituto Geográfico Nacional, "Líneas límite" (CC BY 4.0), via
 *   `es-atlas`: the boundaries between autonomous communities.
 *
 * Outputs, all GeoJSON in longitude/latitude:
 *
 * - `src/lib/geo/data/spain-outline.json`: simplified for the static SVG map
 *   the server renders on the home page.
 * - `public/geo/spain.json`: fuller detail for the interactive finder map.
 * - `public/geo/world.json`: every country, for the interactive experiences
 *   map, from Natural Earth 1:110m plus the small ones only 1:50m has (Malta,
 *   Singapore). Each carries its ISO 3166-1 alpha-2 `code`, a `box` to frame
 *   it and, when it is too small to see at world scale, a `dot`.
 *
 * Run with `pnpm --filter @iaeste/web generate:geo` and commit the result.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import type {
  Feature,
  FeatureCollection,
  Geometry,
  MultiLineString,
  MultiPolygon,
  Polygon,
  Position,
} from "geojson";
import type { GeometryObject, Topology } from "topojson-specification";
import {
  geoArea,
  geoBounds,
  geoCentroid,
  geoIdentity,
  geoStream,
} from "d3-geo";
import { feature, mesh } from "topojson-client";
import { presimplify, quantile, simplify } from "topojson-simplify";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..");

function readTopology(specifier: string): Topology {
  return JSON.parse(
    readFileSync(require.resolve(specifier), "utf8"),
  ) as Topology;
}

/** Longitude/latitude window the maps can ever show. */
const WINDOW: [[number, number], [number, number]] = [
  [-22, 24],
  [12, 48],
];

const NEIGHBOURS = [
  "Portugal",
  "France",
  "Andorra",
  "Morocco",
  "Algeria",
  "Gibraltar",
  "W. Sahara",
];

const noop = () => undefined;

/** Clips polygons to `WINDOW`, returning one polygon per output ring. */
function clipPolygons(geometry: Geometry): Position[][][] {
  const clip = geoIdentity().clipExtent(WINDOW);
  const rings: Position[][] = [];
  let ring: Position[] = [];
  const sink = {
    point(x: number, y: number) {
      ring.push([x, y]);
    },
    lineStart() {
      ring = [];
    },
    lineEnd() {
      if (ring.length > 2) {
        const first = ring[0];
        if (first) ring.push(first);
        rings.push(ring);
      }
    },
    polygonStart: noop,
    polygonEnd: noop,
    sphere: noop,
  };
  geoStream(geometry, clip.stream(sink));
  return rings.map((clipped) => {
    // Planar clipping can hand rings back in either direction. d3-geo reads
    // a ring as the smaller of the two areas it bounds only when it winds
    // clockwise, so flip any ring that claims most of the sphere.
    const polygon: Polygon = { type: "Polygon", coordinates: [clipped] };
    return geoArea(polygon) > 2 * Math.PI
      ? [[...clipped].reverse()]
      : [clipped];
  });
}

function multiPolygon(geometry: Polygon | MultiPolygon): MultiPolygon {
  return geometry.type === "MultiPolygon"
    ? geometry
    : { type: "MultiPolygon", coordinates: [geometry.coordinates] };
}

function round(value: unknown, digits: number): unknown {
  if (typeof value === "number") return Number(value.toFixed(digits));
  if (Array.isArray(value)) return value.map((item) => round(item, digits));
  return value;
}

function roundGeometry<G extends MultiPolygon | MultiLineString>(
  geometry: G,
  digits: number,
): G {
  return { ...geometry, coordinates: round(geometry.coordinates, digits) };
}

/**
 * Share of points to keep in each layer, ranked by Visvalingam weight. 1
 * keeps the source detail.
 */
interface Detail {
  spain: number;
  neighbours: number;
  regions: number;
}

interface Variant {
  file: string;
  detail: Detail;
  digits: number;
}

function simplified(specifier: string, keep: number): Topology {
  const topology = readTopology(specifier);
  if (keep >= 1) return topology;
  const weighted = presimplify(topology as Topology<Record<string, never>>);
  return simplify(weighted, quantile(weighted, keep));
}

function countries(keep: number, scale = "10m") {
  const world = simplified(`world-atlas/countries-${scale}.json`, keep);
  return (
    feature(
      world,
      world.objects.countries as GeometryObject<{ name: string }>,
    ) as FeatureCollection<Polygon | MultiPolygon, { name: string }>
  ).features;
}

function build({ detail, digits }: Variant): FeatureCollection {
  const spain = countries(detail.spain).find(
    (country) => country.properties.name === "Spain",
  );
  if (!spain) throw new Error("Spain is missing from world-atlas.");

  const neighbours = countries(detail.neighbours)
    .filter((country) => NEIGHBOURS.includes(country.properties.name))
    .map((country) => clipPolygons(country.geometry))
    .flat();

  const ign = simplified("es-atlas/es/autonomous_regions.json", detail.regions);
  const regionsObject = ign.objects.autonomous_regions as GeometryObject<{
    name: string;
  }>;
  const isGibraltar = (geometry: GeometryObject) => {
    const properties: { name?: unknown } = geometry.properties ?? {};
    return (
      typeof properties.name === "string" &&
      properties.name.startsWith("Gibraltar")
    );
  };
  // Shared edges only: the coast comes from Natural Earth, and the edge with
  // Gibraltar is a national border, not a regional one.
  const regions = mesh(
    ign,
    regionsObject,
    (a, b) => a !== b && !isGibraltar(a) && !isGibraltar(b),
  );

  const features: Feature[] = [
    {
      type: "Feature",
      properties: { kind: "spain" },
      geometry: roundGeometry(multiPolygon(spain.geometry), digits),
    },
    {
      type: "Feature",
      properties: { kind: "neighbours" },
      geometry: roundGeometry(
        { type: "MultiPolygon", coordinates: neighbours },
        digits,
      ),
    },
    {
      type: "Feature",
      properties: { kind: "regions" },
      geometry: roundGeometry(regions, digits),
    },
  ];

  return {
    type: "FeatureCollection",
    // Kept in the file so the attribution travels with the data.
    ...{
      attribution:
        "Natural Earth (public domain); regional boundaries © Instituto Geográfico Nacional de España, CC BY 4.0",
    },
    features,
  };
}

const variants: Variant[] = [
  {
    file: "src/lib/geo/data/spain-outline.json",
    detail: { spain: 0.4, neighbours: 0.08, regions: 0.4 },
    digits: 3,
  },
  {
    file: "public/geo/spain.json",
    detail: { spain: 1, neighbours: 0.5, regions: 1 },
    digits: 4,
  },
];

/**
 * world-atlas ids are ISO numeric codes, which Intl canonicalises to alpha-2
 * ("und-276" is "und-DE"). Kosovo has no numeric code.
 */
function alpha2(country: Feature<Geometry, { name: string }>) {
  if (country.properties.name === "Kosovo") return "XK";
  if (country.id === undefined) return undefined;
  const region = new Intl.Locale(`und-${String(country.id)}`).region;
  return region && /^[A-Z]{2}$/.test(region) ? region : undefined;
}

/**
 * A ring that crosses the antimeridian jumps from 180 to -180, which a flat
 * map fills as a band across the whole world. Moving its western half past
 * 180 keeps it in one piece (Russia's Chukotka, Fiji).
 */
function unwrap(geometry: MultiPolygon): MultiPolygon {
  const crosses = (ring: Position[]) =>
    ring.some(
      ([lng = 0], i) => Math.abs(lng - (ring[i - 1]?.[0] ?? lng)) > 180,
    );
  return {
    ...geometry,
    coordinates: geometry.coordinates.map((polygon) =>
      polygon.map((ring) =>
        crosses(ring)
          ? ring.map(([lng = 0, lat = 0]) => [lng < 0 ? lng + 360 : lng, lat])
          : ring,
      ),
    ),
  };
}

/** About 25 000 km², the size of a country a few pixels wide at world scale. */
const DOT_BELOW = 6e-4;

interface WorldCountry {
  code?: string;
  /** [west, south, east, north] of the biggest part, east past 180 when it
   * crosses the antimeridian. */
  box?: number[];
  dot?: number[];
}

function world(): FeatureCollection {
  const tagged = (scale: string, keep = 1) =>
    countries(keep, scale)
      .filter((country) => country.properties.name !== "Antarctica")
      .flatMap((country): Feature<MultiPolygon, WorldCountry>[] => {
        const geometry = unwrap(
          roundGeometry(multiPolygon(country.geometry), 2),
        );
        const area = geoArea(geometry);
        // Simplifying and rounding can flatten a small island to nothing, or
        // flip it into a ring that d3 reads as the rest of the globe.
        if (area === 0 || area > 2 * Math.PI) return [];
        // The biggest part frames the country: mainland France, not Guiana.
        const main = geometry.coordinates
          .map((coordinates): Polygon => ({ type: "Polygon", coordinates }))
          .reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a));
        const [[west, south], [east, north]] = geoBounds(main);
        const code = alpha2(country);
        return [
          {
            type: "Feature",
            properties: code
              ? {
                  code,
                  box: round(
                    [west, south, east < west ? east + 360 : east, north],
                    1,
                  ) as number[],
                  dot:
                    area < DOT_BELOW
                      ? (round(geoCentroid(main), 2) as number[])
                      : undefined,
                }
              : {},
            geometry,
          },
        ];
      });
  const coarse = tagged("110m");
  const drawn = new Set(coarse.map((country) => country.properties.code));
  const small = tagged("50m").filter(
    (country) => !drawn.has(country.properties.code),
  );
  const features = [...coarse, ...small];
  const codes = features.flatMap((country) => country.properties.code ?? []);
  if (new Set(codes).size !== codes.length) {
    throw new Error("A country code appears twice on the world map.");
  }
  for (const code of ["ES", "DE", "BR", "IN", "US", "LU", "MT", "SG", "XK"]) {
    if (!codes.includes(code)) {
      throw new Error(`${code} is missing from the world map.`);
    }
  }
  return {
    type: "FeatureCollection",
    ...{ attribution: "Natural Earth (public domain)" },
    features,
  };
}

function write(file: string, collection: FeatureCollection) {
  const target = path.join(root, file);
  mkdirSync(path.dirname(target), { recursive: true });
  const json = JSON.stringify(collection);
  writeFileSync(target, `${json}\n`);
  console.log(`${file}: ${(json.length / 1024).toFixed(1)} KiB`);
}

for (const variant of variants) write(variant.file, build(variant));
write("public/geo/world.json", world());
