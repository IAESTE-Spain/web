import type { Point } from "./projection";

export type LabelSide = "left" | "right";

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
