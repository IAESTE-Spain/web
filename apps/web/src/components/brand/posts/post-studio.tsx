"use client";

import { useMemo, useRef, useState } from "react";
import { LightbulbIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { Strips, StudioLists, UpdateFields } from "./post-fields";
import type { PostFields as Fields } from "./post-url";
import type { PostUpload } from "./use-post-image";
import type { PostFormat, PostTemplate } from "@/lib/posts/types";
import { postFormats, postTemplates } from "@/lib/posts/types";
import { Choices } from "../choices";
import { PostBackground } from "./post-background";
import { PostFields } from "./post-fields";
import { PostPreview } from "./post-preview";
import { backgroundFor, postUrl } from "./post-url";
import { usePostImage } from "./use-post-image";

/** How long the preview waits after the last keystroke before rendering. */
const TYPING_DELAY = 400;

/**
 * Picks a template and a format, fills in the template's fields and shows
 * the renderer's image for them, ready to download.
 */
export function PostStudio({
  captionTip,
  ...lists
}: StudioLists & {
  /** Advice on the post's caption, from the CMS. */
  captionTip: string;
}) {
  const t = useTranslations("BrandPosts");
  const locale = useLocale();
  const [template, setTemplate] = useState<PostTemplate>("experience");
  const [format, setFormat] = useState<PostFormat>("feed");

  const firstExperience = lists.experiences[0];
  const firstQuote = lists.experiences.find((e) => e.hasQuote);
  const initial: Fields = {
    experience: firstExperience?.slug ?? "",
    event: lists.events[0]?.slug ?? "",
    source: firstQuote?.slug ?? "",
    layout: "headline",
    photo: lists.library[0]?.slug ?? "",
    background: "photo",
    texts: {
      ...lists.defaults,
      experience: {
        ...lists.defaults.experience,
        ...firstExperience?.texts,
      },
      event: { ...lists.defaults.event, ...lists.events[0]?.texts },
      testimonial: {
        ...lists.defaults.testimonial,
        ...firstQuote?.testimonial,
      },
    },
  };
  const [fields, setFields] = useState(initial);
  // What the preview shows: picks apply at once, typing after a pause.
  const [settled, setSettled] = useState(initial);
  const timer = useRef<number | undefined>(undefined);
  const [upload, setUpload] = useState<PostUpload | null>(null);
  const [strips, setStrips] = useState<Strips>({});
  const background = backgroundFor(template, settled.background);
  const photo =
    template === "experience"
      ? lists.experiences.find((e) => e.slug === fields.experience)?.photo
      : template === "event"
        ? lists.events.find((e) => e.slug === fields.event)?.photo
        : undefined;
  const url = postUrl(template, format, locale, settled);
  const files = useMemo(
    () =>
      template === "offer"
        ? strips
        : background === "upload" && upload
          ? { image: upload }
          : {},
    [template, strips, background, upload],
  );
  const image = usePostImage(url, files);

  const update: UpdateFields = (patch, typed = false) => {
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

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-16">
      <form
        className="flex max-w-xl flex-col gap-8"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <Choices
          variant="cards"
          legend={t("template")}
          name="template"
          value={template}
          onChange={setTemplate}
          options={postTemplates.map((value) => ({
            value,
            label: t(`templates.${value}.name`),
            description: t(`templates.${value}.description`),
          }))}
        />
        <Choices
          variant="segmented"
          legend={t("format")}
          name="format"
          value={format}
          onChange={setFormat}
          options={postFormats.map((value) => ({
            value,
            label: t(`formats.${value}`),
          }))}
        />
        <PostBackground
          template={template}
          chosen={fields.background}
          photo={photo}
          onChoose={(choice) => {
            update({ background: choice });
          }}
          upload={upload}
          onUpload={setUpload}
          library={lists.library}
          libraryPhoto={fields.photo}
          onLibraryPhoto={(photo) => {
            update({ photo });
          }}
        />
        <div className="border-line flex flex-col gap-6 border-t pt-8">
          <PostFields
            template={template}
            fields={fields}
            update={update}
            lists={lists}
            strips={strips}
            onStrips={setStrips}
          />
        </div>
      </form>

      <section aria-label={t("preview")} className="lg:sticky lg:top-28">
        <PostPreview
          image={image}
          template={template}
          format={format}
          background={background}
          alt={t("preview")}
        />
        <aside className="bg-sky-tint text-ink mx-auto mt-8 flex max-w-sm gap-3 rounded-md p-4 text-sm leading-relaxed">
          <LightbulbIcon
            aria-hidden
            className="text-blue mt-0.5 size-4 shrink-0"
          />
          <p>
            <span className="font-semibold">{t("captionTitle")}</span>{" "}
            {captionTip}
          </p>
        </aside>
      </section>
    </div>
  );
}
