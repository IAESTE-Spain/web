import { DownloadIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Card, CardDescription } from "@iaeste/ui/components/card";
import { cn } from "@iaeste/ui/lib/utils";

import type { BrandFile } from "@/lib/content";
import { formatBytes } from "@/lib/brand/guide";
import { FilePreview } from "./file-preview";

/**
 * Downloadable files as cards: a preview, what the file is for, and its
 * format and size. `fit="cover"` fills the preview with a photo; documents
 * and banners are shown whole. An image's preview opens it at full size.
 */
export function FileGrid({
  files,
  fit = "contain",
  className,
}: {
  files: BrandFile[];
  fit?: "cover" | "contain";
  className?: string;
}) {
  const t = useTranslations("Brand.files");
  const locale = useLocale();
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {files.map((file) => (
        <li key={file.id}>
          <Card
            interactive
            className="group h-full gap-0 overflow-clip p-0 sm:p-0"
          >
            <FilePreview file={file} fit={fit} />
            <div className="flex flex-1 flex-col gap-2 p-5">
              <a
                href={file.url}
                download={file.filename}
                data-track="brand-file"
                data-track-file={file.filename}
                className="text-navy flex items-start justify-between gap-3 font-semibold after:absolute after:inset-0 after:rounded-xl"
              >
                {file.title}
                <DownloadIcon
                  aria-hidden
                  className="text-ink-soft group-hover:text-navy mt-0.5 size-4 shrink-0 transition-colors"
                />
              </a>
              <CardDescription className="text-sm">
                {file.description}
              </CardDescription>
              <p className="text-ink-soft mt-auto pt-2 text-sm tabular-nums">
                {[
                  file.filename.split(".").at(-1)?.toUpperCase(),
                  formatBytes(file.bytes, locale),
                  file.width && file.height
                    ? `${file.width} × ${file.height}`
                    : null,
                  file.english ? t("english") : null,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}
