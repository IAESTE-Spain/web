import type { CSSProperties } from "react";
import { useId, useState } from "react";
import { ImageIcon, ImageUpIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { buttonVariants } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { PostUpload } from "./use-post-image";
import type { Media } from "@/lib/content";
import type {
  PostBackground as Background,
  PostTemplate,
} from "@/lib/posts/types";
import { FieldError } from "@/components/leads/fields";
import { Photo } from "@/components/media/photo";
import { GRADIENTS, NIGHT_GRADIENT } from "@/lib/posts/templates/frame";
import { MAX_UPLOAD_BYTES, templateBackgrounds } from "@/lib/posts/types";
import { backgroundFor } from "./post-url";

const ACCEPT = "image/jpeg,image/png,image/webp";

const swatches: Record<Background, CSSProperties | null> = {
  photo: null,
  navy: { backgroundImage: NIGHT_GRADIENT },
  blue: { backgroundImage: GRADIENTS.blue },
  green: { backgroundImage: GRADIENTS.green },
  upload: null,
};

let uploads = 0;

/**
 * The backgrounds a template offers as tiles, and a file picker under them
 * once the user's own image is chosen. The photo tile shows the picked
 * content's photo, which the post uses.
 */
export function PostBackground({
  template,
  chosen,
  photo,
  onChoose,
  upload,
  onUpload,
}: {
  template: PostTemplate;
  chosen: Background;
  photo?: Media;
  onChoose: (background: Background) => void;
  upload: PostUpload | null;
  onUpload: (upload: PostUpload) => void;
}) {
  const t = useTranslations("BrandPosts");
  const id = useId();
  const [invalid, setInvalid] = useState(false);
  const value = backgroundFor(template, chosen);

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-ink mb-2 text-sm font-semibold">
        {t("background")}
      </legend>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
        {templateBackgrounds[template].map((background) => {
          const swatch = swatches[background];
          const shown = background === "photo" ? photo : undefined;
          const Icon = background === "photo" ? ImageIcon : ImageUpIcon;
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
        <div className="mt-2 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <label
              className={cn(
                buttonVariants({ variant: "outline" }),
                "has-focus-visible:ring-blue/25 has-focus-visible:ring-3",
              )}
            >
              <ImageUpIcon aria-hidden />
              {t(upload ? "upload.change" : "upload.choose")}
              <input
                type="file"
                accept={ACCEPT}
                aria-describedby={`${id}-hint${invalid ? ` ${id}-error` : ""}`}
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (!file) return;
                  const ok =
                    ACCEPT.split(",").includes(file.type) &&
                    file.size <= MAX_UPLOAD_BYTES;
                  setInvalid(!ok);
                  if (ok) onUpload({ file, id: ++uploads });
                }}
              />
            </label>
            {upload ? (
              <span className="text-ink min-w-0 truncate text-sm">
                {upload.file.name}
              </span>
            ) : null}
          </div>
          <p id={`${id}-hint`} className="text-ink-soft text-sm">
            {t("upload.hint")}
          </p>
          <FieldError
            id={id}
            error={invalid ? t("upload.invalid") : undefined}
          />
        </div>
      ) : null}
    </fieldset>
  );
}
