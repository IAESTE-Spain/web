import { brandCopy } from "@iaeste/content-seed/brand";
import { brandFiles } from "@iaeste/content-seed/brand-files";
import { deepMerge } from "@iaeste/content-seed/merge";

import type { WireBrandFile } from "../payload/brand";
import type { BrandFile, BrandGuide, Locale } from "../types";
import { mapBrandFile, mapBrandGuide } from "../payload/brand";

/** The brand guide as a freshly seeded CMS serves it. */
export function brandGuideFor(locale: Locale): BrandGuide {
  return mapBrandGuide(deepMerge(brandCopy.es, brandCopy[locale]));
}

/** The seed's files, served by the site itself from `public/brand/files`. */
export function brandFilesFor(locale: Locale): BrandFile[] {
  return brandFiles.flatMap((spec) => {
    const wire: WireBrandFile = {
      id: spec.filename,
      title: spec.title[locale],
      description: spec.description[locale],
      section: spec.section,
      english: spec.english,
      filename: spec.filename,
      url: `/brand/files/${spec.filename}`,
      filesize: spec.bytes,
      width: spec.width,
      height: spec.height,
      sizes: {
        preview: {
          url: `/brand/files/previews/${spec.filename.replace(/\.\w+$/, "")}.webp`,
        },
      },
    };
    return mapBrandFile(wire, "") ?? [];
  });
}
