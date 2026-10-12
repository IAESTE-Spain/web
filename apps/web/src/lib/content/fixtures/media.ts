import type { ImageSpec } from "@iaeste/content-seed/images";

import type { MapContext } from "../payload/shared";
import type { WireMedia } from "../payload/wire";
import type { Locale, Media } from "../types";
import { mapMedia } from "../payload/media";

/**
 * What the CMS mappers get for fixture content. The images are files in
 * `public/images`, so their URLs need no origin.
 */
export const fixtureContext = (locale: Locale): MapContext => ({
  locale,
  mediaOrigin: "",
});

/** A seed image as the CMS returns its upload. */
export function wireImage(spec: ImageSpec, locale: Locale): WireMedia {
  return {
    id: spec.filename,
    url: `/images/${spec.filename}`,
    alt: typeof spec.alt === "string" ? spec.alt : spec.alt[locale],
    width: spec.width,
    height: spec.height,
    focalX: spec.focal?.x,
    focalY: spec.focal?.y,
  };
}

export function image(spec: ImageSpec, locale: Locale): Media | undefined {
  return mapMedia(wireImage(spec, locale), "");
}
