import { useId } from "react";
import { useTranslations } from "next-intl";

import type { PostFields as Fields, StudioTexts, TextGroup } from "./post-url";
import type { PostUpload } from "./use-post-image";
import type { Media } from "@/lib/content";
import type { PostTemplate } from "@/lib/posts/types";
import { Field, NativeSelect } from "@/components/leads/fields";
import {
  EXPERIENCE_LAYOUT_TEXTS,
  FRAME_TEXTS,
  POST_TEXTS,
} from "@/lib/posts/texts";
import { experienceLayouts } from "@/lib/posts/types";
import { Choices } from "../choices";
import { LibraryPicker } from "./library-picker";
import { PostTexts } from "./post-texts";
import { UploadPicker } from "./upload-picker";

export interface StudioOption {
  slug: string;
  label: string;
  /** What the `photo` background shows. */
  photo?: Media;
}

export interface StudioLists {
  /** `texts` fills an experience post, `testimonial` a testimonial. */
  experiences: (StudioOption & {
    hasQuote: boolean;
    texts: Record<string, string>;
    testimonial: Record<string, string>;
  })[];
  events: (StudioOption & { texts: Record<string, string> })[];
  /** The site's photo library; `slug` is the photo's key. */
  library: StudioOption[];
  /** What each text starts as without content. */
  defaults: StudioTexts;
}

/** The offer's photo strips the user uploaded. */
export interface Strips {
  disciplinePhoto?: PostUpload;
  countryPhoto?: PostUpload;
}

/** `typed` marks a change from typing, which the preview waits on. */
export type UpdateFields = (patch: Partial<Fields>, typed?: boolean) => void;

/** The inputs one template needs, then the header and footer texts. */
export function PostFields({
  template,
  fields,
  update,
  lists,
  strips,
  onStrips,
}: {
  template: PostTemplate;
  fields: Fields;
  update: UpdateFields;
  lists: StudioLists;
  strips: Strips;
  onStrips: (strips: Strips) => void;
}) {
  const t = useTranslations("BrandPosts");
  const id = useId();

  /** Puts a picked experience's or event's texts over the ones typed so far. */
  const fill = (group: TextGroup, texts: Record<string, string>) => ({
    ...fields.texts,
    [group]: { ...fields.texts[group], ...texts },
  });
  const texts = (group: TextGroup, keys: readonly string[]) => (
    <PostTexts
      group={group}
      keys={keys}
      values={fields.texts[group]}
      defaults={lists.defaults[group]}
      onChange={(key, value) => {
        update({ texts: fill(group, { [key]: value }) }, true);
      }}
    />
  );
  const picker = (
    name: "experience" | "event" | "source",
    options: (StudioOption & { texts?: Record<string, string> })[],
    onPick: (slug: string) => void,
    none?: string,
  ) => (
    <Field id={`${id}-${name}`} label={t(`fields.${name}`)}>
      <NativeSelect
        id={`${id}-${name}`}
        value={fields[name]}
        onChange={(event) => {
          onPick(event.target.value);
        }}
      >
        {options.map((item) => (
          <option key={item.slug} value={item.slug}>
            {item.label}
          </option>
        ))}
        {none ? <option value="">{none}</option> : null}
      </NativeSelect>
    </Field>
  );

  const own = (() => {
    switch (template) {
      case "experience":
        return (
          <>
            <Choices
              variant="segmented"
              legend={t("fields.layout")}
              name="layout"
              value={fields.layout}
              onChange={(layout) => {
                update({ layout });
              }}
              options={experienceLayouts.map((value) => ({
                value,
                label: t(`layouts.${value}`),
              }))}
            />
            {lists.experiences.length > 0
              ? picker("experience", lists.experiences, (slug) => {
                  const item = lists.experiences.find((e) => e.slug === slug);
                  update({
                    experience: slug,
                    texts: fill("experience", item?.texts ?? {}),
                  });
                })
              : null}
            {texts("experience", EXPERIENCE_LAYOUT_TEXTS[fields.layout])}
          </>
        );
      case "event":
        return (
          <>
            {lists.events.length > 0
              ? picker("event", lists.events, (slug) => {
                  const item = lists.events.find((e) => e.slug === slug);
                  update({
                    event: slug,
                    texts: fill("event", item?.texts ?? {}),
                  });
                })
              : null}
            {texts("event", Object.keys(POST_TEXTS.event))}
          </>
        );
      case "testimonial":
        return (
          <>
            {picker(
              "source",
              lists.experiences.filter((e) => e.hasQuote),
              (slug) => {
                const item = lists.experiences.find((e) => e.slug === slug);
                update({
                  source: slug,
                  texts: fill("testimonial", item?.testimonial ?? {}),
                });
              },
              t("fields.ownQuote"),
            )}
            {texts("testimonial", Object.keys(POST_TEXTS.testimonial))}
          </>
        );
      case "offer":
        return (
          <>
            {texts("offer", Object.keys(POST_TEXTS.offer))}
            <div className="flex flex-col gap-4">
              <LibraryPicker
                legend={t("fields.disciplinePhoto")}
                photos={lists.library}
                value={strips.disciplinePhoto ? "" : fields.photo}
                onChange={(photo) => {
                  onStrips({ ...strips, disciplinePhoto: undefined });
                  update({ photo });
                }}
              />
              <UploadPicker
                upload={strips.disciplinePhoto}
                onUpload={(disciplinePhoto) => {
                  onStrips({ ...strips, disciplinePhoto });
                }}
                onRemove={() => {
                  onStrips({ ...strips, disciplinePhoto: undefined });
                }}
                hint={t("fields.disciplinePhotoHint")}
              />
            </div>
            <fieldset className="flex flex-col gap-2">
              <legend className="text-ink mb-2 text-sm font-semibold">
                {t("fields.countryPhoto")}{" "}
                <span className="text-ink-soft font-normal">
                  ({t("optional")})
                </span>
              </legend>
              <UploadPicker
                upload={strips.countryPhoto}
                onUpload={(countryPhoto) => {
                  onStrips({ ...strips, countryPhoto });
                }}
                onRemove={() => {
                  onStrips({ ...strips, countryPhoto: undefined });
                }}
                hint={t("fields.countryPhotoHint")}
              />
            </fieldset>
          </>
        );
      case "announcement":
        return texts("announcement", Object.keys(POST_TEXTS.announcement));
    }
  })();

  return (
    <>
      <p className="text-ink-soft text-sm">{t("textsHint")}</p>
      {own}
      <fieldset className="border-line flex flex-col gap-4 border-t pt-6">
        <legend className="text-ink mb-2 text-sm font-semibold">
          {t("frameTexts")}
        </legend>
        {texts("frame", Object.keys(FRAME_TEXTS))}
      </fieldset>
    </>
  );
}
