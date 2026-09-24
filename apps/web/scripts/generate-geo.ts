/**
 * Builds the map geometry the site ships, from two open datasets:
 *
 * - Natural Earth 1:10m admin-0 countries (public domain), via `world-atlas`:
 *   the outline of Spain (mainland, Balearic and Canary Islands, Ceuta,
 *   Melilla) and the neighbouring coasts for context.
 * - Instituto Geográfico Nacional, "Líneas límite" (CC BY 4.0), via
 *   `es-atlas`: the boundaries between autonomous communities.
 *
 * Outputs, both GeoJSON in longitude/latitude:
 *
 * - `src/lib/geo/data/spain-outline.json`: simplified for the static SVG map
 *   the server renders on the home page.
 * - `public/geo/spain.json`: fuller detail for the interactive finder map.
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
import { geoArea, geoIdentity, geoStream } from "d3-geo";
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

function countries(keep: number) {
  const world = simplified("world-atlas/countries-10m.json", keep);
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
      geometry: roundGeometry(
        spain.geometry.type === "MultiPolygon"
          ? spain.geometry
          : { type: "MultiPolygon", coordinates: [spain.geometry.coordinates] },
        digits,
      ),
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

for (const variant of variants) {
  const target = path.join(root, variant.file);
  mkdirSync(path.dirname(target), { recursive: true });
  const json = JSON.stringify(build(variant));
  writeFileSync(target, `${json}\n`);
  console.log(`${variant.file}: ${(json.length / 1024).toFixed(1)} KiB`);
}
