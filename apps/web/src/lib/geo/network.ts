import { geoDistance } from "d3-geo";

import type { LngLat, Point } from "./projection";
import { isInCanaries } from "./projection";

/**
 * Links each place to its nearest neighbours by distance on the globe,
 * without duplicates: the web that ties committees together on the map.
 * Places on the Peninsula and the Balearics link to their two nearest; the
 * Canary Islands, drawn in an inset, link only to their nearest, so one line
 * leaves the inset rather than a fan. Returns index pairs, lower first.
 */
export function nearestNeighbourEdges(
  places: readonly LngLat[],
): [number, number][] {
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  places.forEach((from, i) => {
    places
      .map((to, j) => ({ j, d: geoDistance([...from], [...to]) }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, isInCanaries(from) ? 1 : 2)
      .forEach(({ j }) => {
        const edge: [number, number] = i < j ? [i, j] : [j, i];
        const key = edge.join("-");
        if (!seen.has(key)) {
          seen.add(key);
          edges.push(edge);
        }
      });
  });
  return edges;
}

/**
 * A quadratic curve from `a` to `b`, bowed to one side by `bow` times the
 * distance, so links read as connections rather than borders.
 */
export function arc(a: Point, b: Point, bow = 0.16): string {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const f = (n: number) => n.toFixed(1);
  return `M${f(a[0])} ${f(a[1])}Q${f(mx - dy * bow)} ${f(my + dx * bow)} ${f(b[0])} ${f(b[1])}`;
}

/** Whether `point` lies within `distance` of any of `others`. */
export function isNear(
  point: Point,
  others: readonly Point[],
  distance: number,
): boolean {
  return others.some(
    (other) => Math.hypot(other[0] - point[0], other[1] - point[1]) < distance,
  );
}

export type LabelSide = "left" | "right";

export interface LabelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Rough extent of a label set beside a point, for collision checks. */
export function labelBox(
  [x, y]: Point,
  side: LabelSide,
  text: string,
  { offset, fontSize }: { offset: number; fontSize: number },
): LabelBox {
  // Geist bold averages a little under 0.6em per character.
  const width = text.length * fontSize * 0.58;
  return {
    x: side === "right" ? x + offset : x - offset - width,
    y: y - fontSize * 0.7,
    width,
    height: fontSize * 1.4,
  };
}

export function isInside([x, y]: Point, box: LabelBox, margin = 0): boolean {
  return (
    x >= box.x - margin &&
    x <= box.x + box.width + margin &&
    y >= box.y - margin &&
    y <= box.y + box.height + margin
  );
}

/**
 * Which side of each point its label goes: right by default, left when the
 * label would run into a neighbour or off the drawing.
 */
export function labelSides(
  points: readonly Point[],
  { width, labelWidth }: { width: number; labelWidth: number },
): LabelSide[] {
  return points.map(([x, y], index) => {
    if (x + labelWidth > width) return "left";
    const crowded = points.some(
      ([ox, oy], other) =>
        other !== index &&
        ox > x &&
        ox - x < labelWidth &&
        Math.abs(oy - y) < 28,
    );
    return crowded ? "left" : "right";
  });
}
