"use client";

import type { ReactNode } from "react";
import { useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, ImageUpIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import type { PostUpload } from "../posts/use-post-image";
import type { CoverNetwork } from "@/lib/covers/networks";
import type { CoverBackground } from "@/lib/covers/wash";
import { Field, NativeSelect } from "@/components/leads/fields";
import { COVER_LIMITS, coverNetworks, COVERS } from "@/lib/covers/networks";
import { coverBackgrounds, coverWash } from "@/lib/covers/wash";
import { Choices } from "../choices";
import { UploadPicker } from "../posts/upload-picker";
import { usePostImage } from "../posts/use-post-image";
import { CoverPreview } from "./cover-preview";

/** How long the preview waits after the last keystroke before rendering. */
const TYPING_DELAY = 400;

const NETWORK_NAMES: Record<CoverNetwork, string> = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  youtube: "YouTube",
  x: "X",
};

const swatches: Partial<Record<CoverBackground, string>> = {
  navy: coverWash("navy", 0.3),
  blue: coverWash("gradient", 0.3),
};

const tile =
  "border-input bg-card hover:border-ink/50 has-checked:border-navy has-checked:bg-sky-tint has-focus-visible:ring-blue/25 text-ink flex cursor-pointer flex-col gap-2 rounded-md border p-2 text-sm font-semibold transition-colors has-focus-visible:ring-3";

type TextKey = keyof typeof COVER_LIMITS;
type Fields = Record<TextKey, string> & {
  background: CoverBackground;
  photo: string;
  logo: string;
};

export interface LibraryPhotoOption {
  key: string;
  src: string;
  alt: string;
}

/**
 * Picks a network, a background and a logo, takes the cover's text and shows
 * the renderer's image for them, with the network's safe area, ready to
 * download.
 */
export function CoverStudio({
  photos,
  committees,
  host,
  handle,
}: {
  photos: LibraryPhotoOption[];
  /** Committees with a logo, by slug. */
  committees: { slug: string; name: string }[];
  host: string;
  handle: string;
}) {
  const t = useTranslations("BrandCovers");
  const id = useId();
  const [network, setNetwork] = useState<CoverNetwork>("linkedin");
  const initial: Fields = {
    title: t("defaults.title"),
    italic: t("defaults.italic"),
    lead: t("defaults.lead"),
    host,
    handle,
    background: "photo",
    photo: photos[0]?.key ?? "",
    logo: "spain",
  };
  const [fields, setFields] = useState(initial);
  // What the preview shows: picks apply at once, typing after a pause.
  const [settled, setSettled] = useState(initial);
  const timer = useRef<number | undefined>(undefined);
  const [image, setImage] = useState<PostUpload | null>(null);
  const [logo, setLogo] = useState<PostUpload | null>(null);

  const update = (patch: Partial<Fields>, typed = false) => {
    const next = { ...fields, ...patch };
    setFields(next);
    window.clearTimeout(timer.current);
    if (typed) {
      timer.current = window.setTimeout(() => {
        setSettled(next);
      }, TYPING_DELAY);
    } else {
      setSettled(next);
    }
  };

  const wantsImage = settled.background === "upload";
  const wantsLogo = settled.logo === "upload";
  const missingUpload = (wantsImage && !image) || (wantsLogo && !logo);
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(settled)) {
    if (value.trim()) query.set(key, value.trim());
  }
  const url =
    settled.title.trim() && !missingUpload
      ? `/cover/${network}?${query.toString()}`
      : null;
  const files = useMemo(
    () => ({
      image: wantsImage ? (image ?? undefined) : undefined,
      logoImage: wantsLogo ? (logo ?? undefined) : undefined,
    }),
    [wantsImage, image, wantsLogo, logo],
  );
  const preview = usePostImage(url, files);

  const text = (key: TextKey, label: ReactNode) => (
    <Field id={`${id}-${key}`} label={label}>
      <Input
        id={`${id}-${key}`}
        value={fields[key]}
        maxLength={COVER_LIMITS[key]}
        required={key === "title"}
        autoComplete="off"
        onChange={(event) => {
          update({ [key]: event.target.value }, true);
        }}
      />
    </Field>
  );
  const optional = (label: string) => (
    <>
      {label}{" "}
      <span className="text-ink-soft font-normal">({t("optional")})</span>
    </>
  );
  const shownPhoto = photos.find((p) => p.key === fields.photo);

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
      <form
        className="flex max-w-xl flex-col gap-8"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <Choices
          variant="cards"
          legend={t("network")}
          name={`${id}-network`}
          value={network}
          onChange={setNetwork}
          options={coverNetworks.map((value) => ({
            value,
            label: NETWORK_NAMES[value],
            description: `${String(COVERS[value].width)} × ${String(COVERS[value].height)} px`,
          }))}
        />

        <fieldset className="flex flex-col gap-2">
          <legend className="text-ink mb-2 text-sm font-semibold">
            {t("background")}
          </legend>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {coverBackgrounds.map((background) => (
              <label key={background} className={tile}>
                <input
                  type="radio"
                  name={`${id}-background`}
                  value={background}
                  checked={fields.background === background}
                  onChange={() => {
                    update({ background });
                  }}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  style={
                    swatches[background]
                      ? { backgroundImage: swatches[background] }
                      : undefined
                  }
                  className={cn(
                    "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm",
                    background === "upload"
                      ? "bg-paper-deep text-ink-soft border-line border border-dashed"
                      : "ring-ink/10 ring-1",
                  )}
                >
                  {background === "photo" && shownPhoto ? (
                    <Image
                      src={shownPhoto.src}
                      alt=""
                      fill
                      sizes="8rem"
                      className="object-cover"
                    />
                  ) : background === "upload" ? (
                    <ImageUpIcon className="size-5" />
                  ) : background === "photo" ? (
                    <ImageIcon className="size-5" />
                  ) : null}
                </span>
                <span className="px-0.5 leading-snug">
                  {t(`backgrounds.${background}`)}
                </span>
              </label>
            ))}
          </div>
          {fields.background === "upload" ? (
            <div className="mt-2">
              <UploadPicker
                upload={image}
                onUpload={setImage}
                copy={{
                  choose: t("upload.choose"),
                  change: t("upload.change"),
                  hint: t("upload.hint"),
                  invalid: t("upload.invalid"),
                }}
              />
            </div>
          ) : null}
        </fieldset>

        {fields.background === "photo" ? (
          <fieldset className="flex flex-col gap-2">
            <legend className="text-ink mb-2 text-sm font-semibold">
              {t("photo")}
            </legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
              {photos.map((photo) => (
                <label
                  key={photo.key}
                  className="has-checked:ring-navy has-focus-visible:ring-blue/40 relative aspect-[4/3] cursor-pointer overflow-hidden rounded-sm ring-offset-2 has-checked:ring-3 has-focus-visible:ring-3"
                >
                  <input
                    type="radio"
                    name={`${id}-photo`}
                    value={photo.key}
                    checked={fields.photo === photo.key}
                    onChange={() => {
                      update({ photo: photo.key });
                    }}
                    className="sr-only"
                  />
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="7rem"
                    className="object-cover"
                  />
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <div className="flex flex-col gap-3">
          <Field id={`${id}-logo`} label={t("logo")}>
            <NativeSelect
              id={`${id}-logo`}
              value={fields.logo}
              onChange={(event) => {
                update({ logo: event.target.value });
              }}
            >
              <option value="spain">{t("logos.spain")}</option>
              {committees.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
              <option value="upload">{t("logos.upload")}</option>
            </NativeSelect>
          </Field>
          {fields.logo === "upload" ? (
            <UploadPicker
              upload={logo}
              onUpload={setLogo}
              copy={{
                choose: t("logoUpload.choose"),
                change: t("logoUpload.change"),
                hint: t("logoUpload.hint"),
                invalid: t("logoUpload.invalid"),
              }}
            />
          ) : null}
        </div>

        <div className="border-line flex flex-col gap-6 border-t pt-8">
          {text("title", t("fields.title"))}
          {text("italic", optional(t("fields.italic")))}
          {text("lead", optional(t("fields.lead")))}
          <div className="grid gap-6 sm:grid-cols-2">
            {text("host", optional(t("fields.host")))}
            {text("handle", optional(t("fields.handle")))}
          </div>
        </div>
      </form>

      <section aria-label={t("preview")} className="lg:sticky lg:top-28">
        <CoverPreview
          image={preview}
          network={network}
          incomplete={t(
            settled.title.trim() ? "incompleteUpload" : "incomplete",
          )}
        />
      </section>
    </div>
  );
}
