import { useId, useState } from "react";
import { ImageUpIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { PostUpload } from "./use-post-image";
import { FieldError } from "@/components/leads/fields";
import { MAX_UPLOAD_BYTES } from "@/lib/posts/types";

const ACCEPT = "image/jpeg,image/png,image/webp";

let uploads = 0;

/**
 * A file picker for one image, checked for type and size before it is sent,
 * with the picked file's name, an optional remove button and a hint.
 */
export function UploadPicker({
  upload,
  onUpload,
  onRemove,
  hint,
  copy,
}: {
  upload: PostUpload | null | undefined;
  onUpload: (upload: PostUpload) => void;
  onRemove?: () => void;
  /** Shown above the accepted formats. */
  hint?: string;
  /** The picker's texts, when not the post studio's. */
  copy?: { choose: string; change: string; hint: string; invalid: string };
}) {
  const t = useTranslations("BrandPosts");
  const text = copy ?? {
    choose: t("upload.choose"),
    change: t("upload.change"),
    hint: t("upload.hint"),
    invalid: t("upload.invalid"),
  };
  const id = useId();
  const [invalid, setInvalid] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <label
          className={cn(
            buttonVariants({ variant: "outline" }),
            "has-focus-visible:ring-blue/25 has-focus-visible:ring-3",
          )}
        >
          <ImageUpIcon aria-hidden />
          {upload ? text.change : text.choose}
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
        {upload && onRemove ? (
          <Button type="button" variant="ghost" size="sm" onClick={onRemove}>
            <XIcon aria-hidden />
            {t("upload.remove")}
          </Button>
        ) : null}
      </div>
      <p id={`${id}-hint`} className="text-ink-soft text-sm">
        {hint ? `${hint} ` : null}
        {text.hint}
      </p>
      <FieldError id={id} error={invalid ? text.invalid : undefined} />
    </div>
  );
}
