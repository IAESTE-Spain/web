import type { CSSProperties } from "react";
import { useId } from "react";
import { ImageIcon, ImageUpIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

import type { StudioOption } from "./post-fields";
import type { PostUpload } from "./use-post-image";
import type { Media } from "@/lib/content";
import type {
  PostBackground as Background,
  PostTemplate,
} from "@/lib/posts/types";
import { Photo } from "@/components/media/photo";
import { COLORS, GRADIENTS } from "@/lib/posts/templates/frame";
import { templateBackgrounds } from "@/lib/posts/types";
import { LibraryPicker } from "./library-picker";
import { backgroundFor } from "./post-url";
import { UploadPicker } from "./upload-picker";

const swatches: Record<Background, CSSProperties | null> = {
  photo: null,
  library: null,
  navy: { backgroundColor: COLORS.navy },
  blue: { backgroundImage: GRADIENTS.blue },
  green: { backgroundImage: GRADIENTS.green },
  upload: null,
};

/**
 * The backgrounds a template offers as tiles, with the library's photos or
 * a file picker under them once one of those is chosen. The photo tiles show
 * the photo the post uses.
 */
export function PostBackground({
  template,
  chosen,
  photo,
  onChoose,
  upload,
  onUpload,
  library,
  libraryPhoto,
  onLibraryPhoto,
}: {
  template: PostTemplate;
  chosen: Background;
  photo?: Media;
  onChoose: (background: Background) => void;
  upload: PostUpload | null;
  onUpload: (upload: PostUpload) => void;
  library: StudioOption[];
  /** The library photo's key. */
  libraryPhoto: string;
  onLibraryPhoto: (key: string) => void;
}) {
  const t = useTranslations("BrandPosts");
  const id = useId();
  const value = backgroundFor(template, chosen);

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-ink mb-2 text-sm font-semibold">
        {t("background")}
      </legend>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
        {templateBackgrounds[template].map((background) => {
          const swatch = swatches[background];
          const shown =
            background === "photo"
              ? photo
              : background === "library"
                ? library.find((p) => p.slug === libraryPhoto)?.photo
                : undefined;
          const Icon = background === "upload" ? ImageUpIcon : ImageIcon;
          return (
            <label
              key={background}
              className="border-input bg-card hover:border-ink/50 has-checked:border-navy has-checked:bg-sky-tint has-focus-visible:ring-blue/25 text-ink flex cursor-pointer flex-col gap-2 rounded-md border p-2 text-sm font-semibold transition-colors has-focus-visible:ring-3"
            >
              <input
                type="radio"
                name={`${id}-background`}
                value={background}
                checked={value === background}
                onChange={() => {
                  onChoose(background);
                }}
                className="sr-only"
              />
              <span
                aria-hidden
                style={swatch ?? undefined}
                className={cn(
                  "flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm",
                  swatch || shown
                    ? "ring-ink/10 ring-1"
                    : "bg-paper-deep text-ink-soft border-line border border-dashed",
                )}
              >
                {shown ? (
                  <Photo image={shown} sizes="8rem" className="size-full" />
                ) : swatch ? null : (
                  <Icon className="size-5" />
                )}
              </span>
              <span className="px-0.5 leading-snug">
                {t(`backgrounds.${background}`)}
              </span>
            </label>
          );
        })}
      </div>
      {value === "upload" ? (
        <div className="mt-2">
          <UploadPicker upload={upload} onUpload={onUpload} />
        </div>
      ) : value === "library" ? (
        <div className="mt-4">
          <LibraryPicker
            legend={t("fields.libraryPhoto")}
            photos={library}
            value={libraryPhoto}
            onChange={onLibraryPhoto}
          />
        </div>
      ) : null}
    </fieldset>
  );
}
