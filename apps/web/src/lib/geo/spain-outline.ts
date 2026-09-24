import type { FeatureCollection, Geometry } from "geojson";

import outline from "./data/spain-outline.json";
import { readSpainGeometry } from "./projection";

/**
 * The simplified outline for maps drawn on the server. Written by
 * `scripts/generate-geo.ts`; the browser never downloads it.
 */
export const spainOutline = readSpainGeometry(
  outline as FeatureCollection<
    Geometry,
    { kind: "spain" | "neighbours" | "regions" }
  >,
);
