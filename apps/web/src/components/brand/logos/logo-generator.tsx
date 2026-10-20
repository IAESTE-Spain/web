"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { DownloadIcon, LoaderCircleIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import type { LogoOptions } from "@/lib/brand/logo-options";
import { Field } from "@/components/leads/fields";
import { track } from "@/lib/analytics";
import { downloadPng, logoFileName } from "@/lib/brand/download";
import {
  customDefaults,
  defaultLogoOptions,
  logoQuery,
  NAME_MAX,
  parseLogoQuery,
} from "@/lib/brand/logo-options";
import { Choices } from "../choices";
import { LogoCustomFields } from "./logo-custom-fields";

/** How long the preview waits after the last change before rendering. */
const TYPING_DELAY = 300;

const subscribeNothing = () => () => undefined;

/**
 * A committee logo in the official format for any name, drawn by
 * `/api/logo`. The options live in the page URL, so a link to the page
 * brings the same logo back.
 */
export function LogoGenerator() {
  // The server render has no URL; once hydrated, start over from it.
  const hydrated = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  const fromUrl = hydrated
    ? parseLogoQuery(new URLSearchParams(window.location.search))
    : null;
  return (
    <Generator
      key={String(hydrated)}
      hydrated={hydrated}
      initial={
        fromUrl?.ok ? fromUrl.options : { ...defaultLogoOptions, name: "" }
      }
    />
  );
}

function fileSlug({ name, frame }: LogoOptions): string {
  const slug = name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return [slug || "logo", frame === "none" ? "" : frame]
    .filter(Boolean)
    .join("-");
}

function Generator({
  initial,
  hydrated,
}: {
  initial: LogoOptions;
  hydrated: boolean;
}) {
  const t = useTranslations("BrandLogos");
  const id = useId();
  const [options, setOptions] = useState(initial);
  const update = (patch: Partial<LogoOptions>) => {
    setOptions((current) => ({ ...current, ...patch }));
  };

  const named = options.name.trim() !== "";
  const shown = named
    ? options
    : { ...options, name: t("generator.namePlaceholder") };
  const url = `/api/logo?${logoQuery(shown)}`;
  const [src, setSrc] = useState(url);
  const [settled, setSettled] = useState<{ src: string; ok: boolean } | null>(
    null,
  );
  const status =
    settled?.src !== src ? "loading" : settled.ok ? "ready" : "failed";

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSrc(url);
    }, TYPING_DELAY);
    return () => {
      window.clearTimeout(timer);
    };
  }, [url]);

  const query = named ? logoQuery(options) : "";
  useEffect(() => {
    if (!hydrated) return;
    const page = new URL(window.location.href);
    page.search = query;
    window.history.replaceState(window.history.state, "", page);
  }, [hydrated, query]);

  const [pngFailed, setPngFailed] = useState(false);
  const usable = named && status === "ready";
  const fileName = (format: "svg" | "png") =>
    logoFileName(fileSlug(options), options.layout, options.colour, format);
  const tracked = (format: "svg" | "png") => {
    track("logo-generator-download", {
      layout: options.layout,
      colour: options.colour,
      format,
      frame: options.frame,
      custom: options.custom,
    });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start lg:gap-16">
      <form
        className="flex max-w-xl flex-col gap-8"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <Field
          id={`${id}-name`}
          label={t("generator.name")}
          hint={t("generator.nameHint")}
        >
          <Input
            id={`${id}-name`}
            value={options.name}
            maxLength={NAME_MAX}
            placeholder={t("generator.namePlaceholder")}
            autoComplete="off"
            aria-describedby={`${id}-name-hint`}
            onChange={(event) => {
              update({ name: event.target.value });
            }}
          />
        </Field>
        <div className="flex flex-wrap gap-x-8 gap-y-6">
          <Choices
            variant="segmented"
            name="generator-layout"
            legend={t("layout.label")}
            value={options.layout}
            onChange={(layout) => {
              update({ layout });
            }}
            options={[
              { value: "horizontal", label: t("layout.horizontal") },
              { value: "vertical", label: t("layout.vertical") },
            ]}
          />
          <Choices
            variant="segmented"
            name="generator-colour"
            legend={t("colour.label")}
            value={options.colour}
            onChange={(colour) => {
              update({ colour });
            }}
            options={[
              { value: "navy", label: t("colour.navy") },
              { value: "white", label: t("colour.white") },
            ]}
          />
        </div>
        <Choices
          variant="cards"
          name="generator-frame"
          legend={t("generator.frame.label")}
          value={options.frame}
          onChange={(frame) => {
            update({ frame });
          }}
          options={(["none", "background", "square"] as const).map((value) => ({
            value,
            label: t(`generator.frame.${value}`),
            description: t(`generator.frame.${value}Description`),
          }))}
        />
        <div className="border-line flex flex-col gap-6 border-t pt-8">
          <Choices
            variant="segmented"
            name="generator-mode"
            legend={t("generator.mode.label")}
            value={options.custom ? "custom" : "standard"}
            onChange={(mode) => {
              update({ custom: mode === "custom" });
            }}
            options={[
              { value: "standard", label: t("generator.mode.standard") },
              { value: "custom", label: t("generator.mode.custom") },
            ]}
          />
          <p className="text-ink-soft -mt-2 max-w-prose text-sm">
            {t(
              options.custom
                ? "generator.customNote"
                : "generator.standardNote",
            )}
          </p>
          {options.custom ? (
            <LogoCustomFields
              options={options}
              update={update}
              reset={() => {
                update({ ...customDefaults, custom: false });
              }}
            />
          ) : null}
        </div>
      </form>

      <section
        aria-label={t("generator.preview")}
        className="flex flex-col gap-4 lg:sticky lg:top-28"
      >
        <div
          className={cn(
            "border-line relative flex h-64 items-center justify-center overflow-hidden rounded-2xl border p-8",
            options.colour === "navy" ? "bg-paper" : "bg-night",
          )}
        >
          {/* A plain img: the route answers with an SVG, nothing to optimise. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={shown.name}
            onLoad={() => {
              setSettled({ src, ok: true });
            }}
            onError={() => {
              setSettled({ src, ok: false });
            }}
            className={cn(
              "max-h-full max-w-full object-contain transition-opacity duration-200",
              status === "loading" && "opacity-50",
              status === "failed" && "invisible",
              !named && "opacity-40",
            )}
          />
          {status === "loading" ? (
            <span
              role="status"
              className="bg-card/90 text-ink shadow-soft absolute inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
            >
              <LoaderCircleIcon aria-hidden className="size-4 animate-spin" />
              {t("generator.loading")}
            </span>
          ) : status === "failed" ? (
            <p
              role="alert"
              className={cn(
                "absolute max-w-64 p-6 text-center text-sm",
                options.colour === "navy" ? "text-ink" : "text-white",
              )}
            >
              {t("generator.failed")}
            </p>
          ) : null}
        </div>
        {named ? null : (
          <p className="text-ink-soft text-sm">{t("generator.empty")}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {usable ? (
            <Button asChild>
              <a
                href={src}
                download={fileName("svg")}
                onClick={() => {
                  tracked("svg");
                }}
              >
                <DownloadIcon aria-hidden />
                {t("downloadSvg")}
              </a>
            </Button>
          ) : (
            <Button disabled>
              <DownloadIcon aria-hidden />
              {t("downloadSvg")}
            </Button>
          )}
          <Button
            variant="outline"
            disabled={!usable}
            onClick={() => {
              tracked("png");
              setPngFailed(false);
              downloadPng(src, fileName("png")).catch(() => {
                setPngFailed(true);
              });
            }}
          >
            <DownloadIcon aria-hidden />
            {t("generator.downloadPng")}
          </Button>
        </div>
        {pngFailed ? (
          <p role="alert" className="text-destructive text-sm">
            {t("pngFailed")}
          </p>
        ) : null}
      </section>
    </div>
  );
}
