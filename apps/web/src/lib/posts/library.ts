import { IMAGE_LIBRARY } from "@iaeste/content-seed/image-library";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import { loadPhoto } from "@/lib/og/assets";

export type LibraryKey = keyof typeof IMAGE_LIBRARY;

export const libraryKeys = Object.keys(IMAGE_LIBRARY) as [
  LibraryKey,
  ...LibraryKey[],
];

/**
 * A photo from the site's library as a JPEG data URI cropped to `size`, or
 * undefined when it cannot be read. `mono` drops the colour, for a photo the
 * template tints itself.
 */
export function loadLibraryPhoto(
  key: LibraryKey,
  size: { width: number; height: number },
  mono = false,
): Promise<string | undefined> {
  return loadPhoto(
    `/images/${IMAGE_LIBRARY[key].filename}`,
    NATIONAL_SITE,
    size,
    mono,
  );
}
