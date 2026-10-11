import type { Media, MediaSize, MediaSizeName } from "../types";
import type { Maybe, Relation, WireMedia, WireMediaSize } from "./wire";

const SIZE_NAMES: readonly MediaSizeName[] = [
  "thumbnail",
  "card",
  "wide",
  "hero",
];

/** Largest first: the rendition handed to the image optimiser. */
const SOURCE_PREFERENCE: readonly MediaSizeName[] = ["hero", "wide"];

/**
 * Makes a CMS file URL (`/api/media/file/a.webp`) absolute on `origin`.
 * Without an origin the URL stays as it is: the fixtures' files are served
 * by the site itself.
 */
export function absoluteMediaUrl(url: string, origin: string): string {
  if (!origin) return url;
  return new URL(url, `${origin.replace(/\/+$/, "")}/`).toString();
}

function toSize(
  size: Maybe<WireMediaSize>,
  origin: string,
): MediaSize | undefined {
  if (!size?.url || !size.width || !size.height) return undefined;
  return {
    url: absoluteMediaUrl(size.url, origin),
    width: size.width,
    height: size.height,
  };
}

/** Whether a relation was populated (depth ≥ 1) rather than left as an id. */
export function isPopulated<T extends object>(
  value: Maybe<Relation<T>>,
): value is T {
  return typeof value === "object" && value !== null;
}

/**
 * Maps a Payload media document to `Media`. The CMS stores the original
 * upload and WebP renditions (`thumbnail` 400×300, `card` 800×600, `wide`
 * 1600w, `hero` 2400w); `url` is the largest rendition that exists, so the
 * Next.js optimiser never has to fetch a camera original. Renditions
 * wider than the original are not generated, which is why the original is
 * the last resort. Returns undefined for unpopulated or broken uploads.
 */
export function mapMedia(
  value: Maybe<Relation<WireMedia>>,
  origin: string,
): Media | undefined {
  if (!isPopulated(value)) return undefined;

  const sizes: Partial<Record<MediaSizeName, MediaSize>> = {};
  for (const name of SIZE_NAMES) {
    const size = toSize(value.sizes?.[name], origin);
    if (size) sizes[name] = size;
  }

  const original = toSize(value, origin);
  const source =
    SOURCE_PREFERENCE.map((name) => sizes[name]).find(Boolean) ?? original;
  if (!source) return undefined;

  return {
    ...source,
    alt: value.alt ?? "",
    ...(value.credit ? { credit: value.credit } : {}),
    ...(value.caption ? { caption: value.caption } : {}),
    ...(typeof value.focalX === "number" && typeof value.focalY === "number"
      ? { focalPoint: { x: value.focalX, y: value.focalY } }
      : {}),
    ...(Object.keys(sizes).length > 0 ? { sizes } : {}),
  };
}
