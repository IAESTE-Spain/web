import path from "node:path";

import type { Localized } from "./cms-client";

/** One row of the photo archive's `manifest.json`. */
export interface PhotoEntry {
  slug: string;
  filename: string;
  alt: Localized;
  credit?: string;
}

export interface StoredExperience {
  id: number;
  slug?: string | null;
  _status?: "draft" | "published" | null;
  photo?: { filename?: string | null } | number | null;
}

/**
 * Whether `stored` is `filename` as the CMS saved it. Payload adds `-1`,
 * `-2`… to a name that is already taken.
 */
export function isSameUpload(stored: string, filename: string) {
  const { name, ext } = path.parse(filename);
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`^${escaped}(-\\d+)?${ext.replace(".", "\\.")}$`).test(
    stored,
  );
}

/**
 * Splits the archive into photos to upload, experiences that already show
 * theirs, and photos whose experience the CMS does not have.
 */
export function planPhotoImport(
  entries: PhotoEntry[],
  experiences: StoredExperience[],
) {
  const bySlug = new Map(experiences.map((e) => [e.slug, e]));
  const upload: { entry: PhotoEntry; experience: StoredExperience }[] = [];
  const done: PhotoEntry[] = [];
  const missing: PhotoEntry[] = [];
  for (const entry of entries) {
    const experience = bySlug.get(entry.slug);
    if (!experience) missing.push(entry);
    else if (
      typeof experience.photo === "object" &&
      experience.photo?.filename &&
      isSameUpload(experience.photo.filename, entry.filename)
    ) {
      done.push(entry);
    } else upload.push({ entry, experience });
  }
  return { upload, done, missing };
}
