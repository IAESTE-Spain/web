import { useId } from "react";

import type { StudioOption } from "./post-fields";
import { Photo } from "@/components/media/photo";

/** The site's photo library as a grid of thumbnails to pick one from. */
export function LibraryPicker({
  legend,
  photos,
  value,
  onChange,
}: {
  legend: string;
  photos: StudioOption[];
  value: string;
  onChange: (key: string) => void;
}) {
  const id = useId();
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-ink mb-2 text-sm font-semibold">{legend}</legend>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {photos.map((photo) => (
          <label
            key={photo.slug}
            className="ring-line hover:ring-ink/50 has-checked:ring-navy has-focus-visible:outline-blue/40 relative aspect-square cursor-pointer overflow-hidden rounded-sm ring-1 transition-shadow has-checked:ring-3 has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name={`${id}-photo`}
              value={photo.slug}
              checked={value === photo.slug}
              aria-label={photo.label}
              onChange={() => {
                onChange(photo.slug);
              }}
              className="sr-only"
            />
            <Photo image={photo.photo} sizes="6rem" className="size-full" />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
