import { useId, useState } from "react";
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

import type { PostImage } from "../posts/use-post-image";
import type { CoverNetwork } from "@/lib/covers/networks";
import { COVERS } from "@/lib/covers/networks";

const percent = (part: number, whole: number) =>
  `${((part / whole) * 100).toFixed(2)}%`;

/**
 * The renderer's PNG at the cover's aspect ratio, with the network's safe
 * area drawn over it on request, then the download and, unless the image
 * only lives in this tab, a link to the full-size image.
 */
export function CoverPreview({
  image,
  network,
  incomplete,
}: {
  image: PostImage;
  network: CoverNetwork;
  /** Why there is nothing to show yet. */
  incomplete: string;
}) {
  const t = useTranslations("BrandCovers");
  const id = useId();
  const [showSafe, setShowSafe] = useState(true);
  const { src } = image;
  const [settled, setSettled] = useState<{ src: string; ok: boolean } | null>(
    null,
  );
  const status = image.failed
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
    if (src) setSettled({ src, ok });
  };
  const { width, height, safe } = COVERS[network];
  const usable = src !== null && status !== "failed" && !image.pending;

  return (
    <div className="flex flex-col gap-5">
      <div
        className="bg-paper-deep ring-line shadow-lift relative w-full overflow-hidden rounded-md ring-1"
        style={{ aspectRatio: `${String(width)} / ${String(height)}` }}
      >
        {src ? (
          <Image
            src={src}
            alt={t("preview")}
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
        {showSafe && status === "ready" ? (
          // The shadow shades everything outside the safe area; the box clips it.
          <span
            aria-hidden
            className="absolute border-2 border-dashed border-white shadow-[0_0_0_100vmax_rgb(0_24_42/0.55)]"
            style={{
              left: percent(safe.x, width),
              top: percent(safe.y, height),
              width: percent(safe.width, width),
              height: percent(safe.height, height),
            }}
          />
        ) : null}
        {status === "ready" ? null : (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-sm"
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
                <p className="text-ink max-w-72">
                  {t(image.local ? "failedUpload" : "failed")}
                </p>
              </>
            ) : (
              <>
                <ImageIcon aria-hidden className="text-ink-soft size-6" />
                <p className="text-ink-soft max-w-72">{incomplete}</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id={`${id}-safe`}
          type="checkbox"
          checked={showSafe}
          onChange={(event) => {
            setShowSafe(event.target.checked);
          }}
          aria-describedby={`${id}-safe-hint`}
          className="accent-navy mt-0.5 size-5 shrink-0 cursor-pointer"
        />
        <div className="flex flex-col gap-1 text-sm leading-relaxed">
          <label htmlFor={`${id}-safe`} className="text-ink font-semibold">
            {t("safeArea")}
          </label>
          <p id={`${id}-safe-hint`} className="text-ink-soft">
            {t("safeAreaHint")}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap">
        {usable ? (
          <>
            <Button asChild size="lg">
              <a
                // An object URL takes no query, so the file name goes here.
                href={image.local ? src : `${src}&download=1`}
                download={image.local ? `iaeste-cover-${network}.png` : true}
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
