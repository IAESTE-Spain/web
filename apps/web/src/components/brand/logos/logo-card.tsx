"use client";

import { useState } from "react";
import { DownloadIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { LogoColour, LogoLayout } from "@/lib/brand/guide";
import { track } from "@/lib/analytics";
import { downloadPng, logoFileName } from "@/lib/brand/download";

/**
 * One logo on the background it is meant for, with SVG and PNG downloads,
 * plus the original EPS when there is one. A PNG source downloads as is.
 */
export function LogoCard({
  id,
  slug,
  name,
  src,
  eps,
  layout,
  colour,
}: {
  id: string;
  slug: string;
  name: string;
  src: string;
  eps?: string;
  layout: LogoLayout;
  colour: LogoColour;
}) {
  const t = useTranslations("BrandLogos");
  const [failed, setFailed] = useState(false);
  const event = { committee: id === "national" ? id : slug, layout, colour };
  const raster = src.endsWith(".png");

  return (
    <article className="bg-card border-line flex flex-col overflow-hidden rounded-2xl border">
      <div
        className={cn(
          "flex h-48 items-center justify-center p-8",
          colour === "navy" ? "bg-paper" : "bg-night",
        )}
      >
        {/* A plain img: these are fixed brand files, not photos to optimise. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={name}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="flex flex-col gap-3 p-4">
        <h3 className="text-navy font-bold">{name}</h3>
        <div className="flex flex-wrap gap-2">
          {raster ? (
            <Button asChild variant="outline" size="sm">
              <a
                href={src}
                download={logoFileName(slug, layout, colour, "png")}
                onClick={() => {
                  track("logo-download", { ...event, format: "png" });
                }}
              >
                <DownloadIcon aria-hidden />
                {t("downloadPng")}
              </a>
            </Button>
          ) : (
            <>
              <Button asChild variant="outline" size="sm">
                <a
                  href={src}
                  download={logoFileName(slug, layout, colour, "svg")}
                  onClick={() => {
                    track("logo-download", { ...event, format: "svg" });
                  }}
                >
                  <DownloadIcon aria-hidden />
                  {t("downloadSvg")}
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  track("logo-download", { ...event, format: "png" });
                  setFailed(false);
                  downloadPng(
                    src,
                    logoFileName(slug, layout, colour, "png"),
                  ).catch(() => {
                    setFailed(true);
                  });
                }}
              >
                <DownloadIcon aria-hidden />
                {t("downloadPng")}
              </Button>
            </>
          )}
          {eps ? (
            <Button asChild variant="outline" size="sm">
              <a
                href={eps}
                download={logoFileName(slug, layout, colour, "eps")}
                onClick={() => {
                  track("logo-download", { ...event, format: "eps" });
                }}
              >
                <DownloadIcon aria-hidden />
                {t("downloadEps")}
              </a>
            </Button>
          ) : null}
        </div>
        {failed ? (
          <p role="alert" className="text-destructive text-sm">
            {t("pngFailed")}
          </p>
        ) : null}
      </div>
    </article>
  );
}
