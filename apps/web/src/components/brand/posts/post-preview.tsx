import { useState } from "react";
import Image from "next/image";
import {
  CircleAlertIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ImageIcon,
  LoaderCircleIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { PostImage } from "./use-post-image";
import type {
  PostBackground,
  PostFormat,
  PostTemplate,
} from "@/lib/posts/types";
import { track } from "@/lib/analytics";
import { POST_SIZES } from "@/lib/posts/types";

type PreviewStatus = "empty" | "loading" | "ready" | "failed";

/**
 * The renderer's PNG at the post's aspect ratio, so the page keeps its
 * height while a new image loads. The renderer answers a bad query with an
 * error status, which reaches the page as the image's `error` event. Below
 * it, the download and, unless the image only lives in this tab, a link to
 * the full-size image.
 */
export function PostPreview({
  image,
  template,
  format,
  background,
  alt,
  incomplete,
}: {
  image: PostImage;
  template: PostTemplate;
  format: PostFormat;
  background: PostBackground;
  alt: string;
  /** Why there is nothing to show yet. */
  incomplete: string;
}) {
  const t = useTranslations("BrandPosts");
  const { src } = image;
  const [settled, setSettled] = useState<{ src: string; ok: boolean } | null>(
    null,
  );
  const status: PreviewStatus = image.failed
    ? "failed"
    : image.pending
      ? "loading"
      : !src
        ? "empty"
        : settled?.src !== src
          ? "loading"
          : settled.ok
            ? "ready"
            : "failed";
  const settle = (ok: boolean) => {
    if (!src) return;
    setSettled({ src, ok });
  };
  const { width: w, height: h } = POST_SIZES[format];
  const width = format === "feed" ? "max-w-sm" : "max-w-72";

  const usable = src !== null && status !== "failed" && !image.pending;

  return (
    <div className="flex flex-col gap-5">
      <div
        className={cn(
          "bg-paper-deep ring-line shadow-lift relative mx-auto w-full overflow-hidden rounded-md ring-1",
          width,
        )}
        style={{ aspectRatio: `${w} / ${h}` }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized
            loading="eager"
            onLoad={() => {
              settle(true);
            }}
            onError={() => {
              settle(false);
            }}
            className={cn(
              "object-cover transition-opacity duration-200",
              status === "loading" && "opacity-50",
              status === "failed" && "invisible",
            )}
          />
        ) : null}
        {status === "ready" ? null : (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-sm"
          >
            {status === "loading" ? (
              <span className="bg-card/90 text-ink shadow-soft inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold">
                <LoaderCircleIcon aria-hidden className="size-4 animate-spin" />
                {t("loading")}
              </span>
            ) : status === "failed" ? (
              <>
                <CircleAlertIcon
                  aria-hidden
                  className="text-destructive size-6"
                />
                <p className="text-ink max-w-56">
                  {t(image.local ? "failedUpload" : "failed")}
                </p>
              </>
            ) : (
              <>
                <ImageIcon aria-hidden className="text-ink-soft size-6" />
                <p className="text-ink-soft max-w-56">{incomplete}</p>
              </>
            )}
          </div>
        )}
      </div>
      <div className={cn("mx-auto flex w-full flex-col gap-1", width)}>
        {usable ? (
          <>
            <Button asChild size="lg">
              <a
                // An object URL takes no query, so the file name goes here.
                href={image.local ? src : `${src}&download=1`}
                download={
                  image.local ? `iaeste-${template}-${format}.png` : true
                }
                onClick={() => {
                  track("post-download", { template, format, background });
                }}
              >
                <DownloadIcon aria-hidden />
                {t("download")}
              </a>
            </Button>
            {image.local ? null : (
              <Button asChild size="lg" variant="ghost">
                <a href={src} target="_blank" rel="noopener">
                  <ExternalLinkIcon aria-hidden />
                  {t("openInNewTab")}
                </a>
              </Button>
            )}
          </>
        ) : (
          <Button size="lg" disabled>
            <DownloadIcon aria-hidden />
            {t("download")}
          </Button>
        )}
      </div>
    </div>
  );
}
