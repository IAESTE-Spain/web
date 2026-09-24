import type { GeoProjection } from "d3-geo";
import type {
  Feature,
  FeatureCollection,
  Geometry,
  MultiLineString,
  MultiPolygon,
  Position,
} from "geojson";
import { geoBounds, geoCentroid, geoConicConformal, geoPath } from "d3-geo";

/** [longitude, latitude], as GeoJSON orders them. */
export type LngLat = readonly [number, number];
export type Point = [number, number];

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The three layers `scripts/generate-geo.ts` writes. */
export interface SpainGeometry {
  spain: MultiPolygon;
  neighbours: MultiPolygon;
  regions: MultiLineString;
}

type GeometryKind = "spain" | "neighbours" | "regions";

export function readSpainGeometry(
  collection: FeatureCollection<Geometry, { kind: GeometryKind }>,
): SpainGeometry {
  const find = (kind: GeometryKind): Geometry => {
    const match = collection.features.find(
      (feature) => feature.properties.kind === kind,
    );
    if (!match) throw new Error(`Map geometry has no "${kind}" layer.`);
    return match.geometry;
  };
  return {
    spain: find("spain") as MultiPolygon,
    neighbours: find("neighbours") as MultiPolygon,
    regions: find("regions") as MultiLineString,
  };
}

/** The Canary Islands sit west of 12°W and south of 30°N; nothing else does. */
export function isInCanaries([lng, lat]: LngLat): boolean {
  return lng < -12 && lat < 30;
}

/** Splits Spain's polygons into the part in the main frame and the islands. */
export function splitCanaries(spain: MultiPolygon): {
  main: MultiPolygon;
  canaries: MultiPolygon;
} {
  const main: Position[][][] = [];
  const canaries: Position[][][] = [];
  for (const polygon of spain.coordinates) {
    const centre = geoCentroid({ type: "Polygon", coordinates: polygon });
    (isInCanaries([centre[0], centre[1]]) ? canaries : main).push(polygon);
  }
  return {
    main: { type: "MultiPolygon", coordinates: main },
    canaries: { type: "MultiPolygon", coordinates: canaries },
  };
}

/**
 * Lambert conformal conic, the projection Spain's national mapping agency
 * uses for small-scale maps of the country. Standard parallels at roughly one
 * sixth and five sixths of the latitude range keep scale error below 1%.
 */
function conic(
  centralMeridian: number,
  parallels: [number, number],
): GeoProjection {
  return geoConicConformal().parallels(parallels).rotate([-centralMeridian, 0]);
}

export interface SpainLayout {
  width: number;
  height: number;
  /** The Canary Islands box, in the bottom-left corner. */
  inset: Rect;
  mainland: GeoProjection;
  canaries: GeoProjection;
  /** Projects a point with whichever projection owns it. */
  project: (point: LngLat) => Point;
}

export interface LayoutOptions {
  /** Width of the drawing in SVG units. Height follows from the geography. */
  width: number;
  /** Space kept free around Spain, for labels and halos. */
  padding: number;
  /** Space between the Canary Islands and the inside of their box. */
  insetPadding: number;
  /**
   * Latitude of the top of the inset box, chosen so the box sits below
   * Ceuta and the Strait and does not hide any of Spain.
   */
  insetTop?: number;
}

/**
 * A composite projection of Spain: the Peninsula, the Balearic Islands, Ceuta
 * and Melilla in one conic conformal frame, and the Canary Islands in their
 * own conic conformal projection at the same scale, moved into a box in the
 * bottom-left corner, where the open Atlantic leaves room for it.
 */
export function createSpainLayout(
  spain: MultiPolygon,
  { width, padding, insetPadding, insetTop = 35.45 }: LayoutOptions,
): SpainLayout {
  const { main, canaries: islands } = splitCanaries(spain);

  const mainland = conic(-3.5, [37, 43]).fitWidth(width - padding * 2, main);
  const [[mx0, my0]] = geoPath(mainland).bounds(main);
  mainland.translate([
    mainland.translate()[0] - mx0 + padding,
    mainland.translate()[1] - my0 + padding,
  ]);

  const canaries = conic(-15.7, [27.9, 29.3])
    .scale(mainland.scale())
    .translate([0, 0]);
  const [[cx0, cy0], [cx1, cy1]] = geoPath(canaries).bounds(islands);

  // Place the box against the left edge, level with the latitude below the
  // Strait. The islands themselves keep their true size.
  const boxTop = mainland([-6, insetTop])?.[1] ?? 0;
  const inset: Rect = {
    x: padding / 2,
    y: boxTop,
    width: cx1 - cx0 + insetPadding * 2,
    height: cy1 - cy0 + insetPadding * 2,
  };
  canaries.translate([
    inset.x + insetPadding - cx0,
    inset.y + insetPadding - cy0,
  ]);

  const [, [, mainBottom]] = geoPath(mainland).bounds(main);
  const height = Math.ceil(
    Math.max(mainBottom + padding, inset.y + inset.height + padding / 2),
  );

  const project = (point: LngLat): Point => {
    const projected = (isInCanaries(point) ? canaries : mainland)([
      point[0],
      point[1],
    ]);
    if (!projected) throw new Error(`Cannot project ${point.join(",")}.`);
    return [projected[0], projected[1]];
  };

  return { width, height, inset, mainland, canaries, project };
}

/** SVG path data for a geometry, clipped to the drawing and rounded. */
export function svgPath(
  projection: GeoProjection,
  geometry: Geometry | Feature,
  clip?: Rect,
): string {
  const clipped = clip
    ? projection
        .clipExtent([
          [clip.x, clip.y],
          [clip.x + clip.width, clip.y + clip.height],
        ])
        .precision(0)
    : projection.precision(0);
  const d = geoPath(clipped).digits(1)(geometry) ?? "";
  clipped.clipExtent(null);
  return d;
}

/** Longitude/latitude box of a geometry: [[west, south], [east, north]]. */
export function lngLatBounds(geometry: Geometry): [LngLat, LngLat] {
  const [[west, south], [east, north]] = geoBounds(geometry);
  return [
    [west, south],
    [east, north],
  ];
}
