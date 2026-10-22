import { brandCopy } from "@iaeste/content-seed/brand";

import type { BrandFile, BrandFileSection, BrandGuide } from "../types";
import type { Maybe, Relation, WireMedia } from "./wire";
import { absoluteMediaUrl, isPopulated } from "./media";
import { str } from "./text";

/**
 * Reads `wire` into the shape of `template`: every string becomes trimmed
 * text or "", every array is read row by row against the template's first
 * row, and fields the template lacks (row ids, versions) are left out.
 */
function conform<T>(template: T, wire: unknown): T {
  if (typeof template === "string") {
    return (str(typeof wire === "string" ? wire : undefined) ?? "") as T;
  }
  if (Array.isArray(template)) {
    const rows: unknown[] = Array.isArray(wire) ? wire : [];
    const row: unknown = template[0];
    return rows.map((wireRow) => conform(row, wireRow)) as T;
  }
  if (typeof template === "object" && template !== null) {
    const source: Record<string, unknown> =
      typeof wire === "object" && wire !== null && !Array.isArray(wire)
        ? (wire as Record<string, unknown>)
        : {};
    return Object.fromEntries(
      Object.entries(template).map(([key, child]) => [
        key,
        conform(child, source[key]),
      ]),
    ) as T;
  }
  return template;
}

/** The CMS global `brand`, in the shape of the Spanish starting copy. */
export function mapBrandGuide(wire: unknown): BrandGuide {
  return conform<BrandGuide>(brandCopy.es, wire);
}

/**
 * `guide` with each blank text taken from `fallback`, so fields added to the
 * guide after the CMS was seeded show the starting copy. Lists stay as the
 * CMS has them, since a row may be blank or removed on purpose.
 */
export function fillBlanks<T>(guide: T, fallback: T): T {
  if (typeof guide === "string") return guide || fallback;
  if (typeof guide !== "object" || guide === null || Array.isArray(guide)) {
    return guide;
  }
  const backup = fallback as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(guide).map(([key, value]) => [
      key,
      fillBlanks(value, backup[key]),
    ]),
  ) as T;
}

export interface WireBrandFile {
  id: number | string;
  title?: Maybe<string>;
  description?: Maybe<string>;
  section?: Maybe<string>;
  english?: Maybe<boolean>;
  filename?: Maybe<string>;
  url?: Maybe<string>;
  filesize?: Maybe<number>;
  mimeType?: Maybe<string>;
  width?: Maybe<number>;
  height?: Maybe<number>;
  sizes?: Maybe<{ preview?: Maybe<{ url?: Maybe<string> }> }>;
  preview?: Maybe<Relation<WireMedia>>;
}

const sections: readonly BrandFileSection[] = ["photos", "social", "documents"];

/**
 * A `brand-files` upload. Its preview is the upload's own 720 px rendition,
 * or for a PDF the image picked as its preview. Returns undefined for an
 * upload without a file.
 */
export function mapBrandFile(
  wire: WireBrandFile,
  origin: string,
): BrandFile | undefined {
  const url = str(wire.url);
  const filename = str(wire.filename);
  const section = sections.find((s) => s === wire.section);
  if (!url || !filename || !section) return undefined;
  const picked = isPopulated(wire.preview) ? wire.preview : undefined;
  const preview =
    str(wire.sizes?.preview?.url) ??
    str(picked?.sizes?.card?.url) ??
    str(picked?.url);
  return {
    id: String(wire.id),
    url: absoluteMediaUrl(url, origin),
    filename,
    title: str(wire.title) ?? filename,
    description: str(wire.description) ?? "",
    section,
    bytes: wire.filesize ?? 0,
    ...(wire.width && wire.height
      ? { width: wire.width, height: wire.height }
      : {}),
    ...(preview ? { preview: absoluteMediaUrl(preview, origin) } : {}),
    english: wire.english ?? false,
  };
}
