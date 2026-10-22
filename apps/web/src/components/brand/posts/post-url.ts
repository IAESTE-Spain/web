import type { Locale } from "@iaeste/validators/locale";

import type {
  ExperienceLayout,
  PostBackground,
  PostFormat,
  PostTemplate,
} from "@/lib/posts/types";
import { templateBackgrounds } from "@/lib/posts/types";

/** A template's texts, or the frame's (brand, host, handle). */
export type TextGroup = PostTemplate | "frame";

/** Every text the studio holds, by group and key, as typed. */
export type StudioTexts = Record<TextGroup, Record<string, string>>;

/** What the studio's form holds, for every template at once. */
export interface PostFields {
  /** The slugs of the experience and event the posts are made from. */
  experience: string;
  event: string;
  /** The slug of the experience a testimonial takes its photo from, or "". */
  source: string;
  layout: ExperienceLayout;
  /** A key of the site's photo library. */
  photo: string;
  /** Kept across templates; one a template lacks gives way to its default. */
  background: PostBackground;
  texts: StudioTexts;
}

/** The background a template shows for the studio's choice. */
export function backgroundFor(
  template: PostTemplate,
  chosen: PostBackground,
): PostBackground {
  const offered: readonly PostBackground[] = templateBackgrounds[template];
  return offered.includes(chosen) ? chosen : (offered[0] ?? chosen);
}

function sourceFor(
  template: PostTemplate,
  f: PostFields,
): Record<string, string> {
  switch (template) {
    case "experience":
      return { slug: f.experience, layout: f.layout };
    case "event":
      return { slug: f.event };
    case "testimonial":
      return { slug: f.source };
    case "offer":
    case "announcement":
      return { photo: f.photo };
  }
}

/**
 * The path of the post renderer (`app/post/[template]`) for these fields.
 * Every text goes along, blank ones too, since the renderer leaves a blank
 * optional text out and fills a blank required one with its default. With
 * `background=upload` the renderer needs the image too, sent by POST.
 */
export function postUrl(
  template: PostTemplate,
  format: PostFormat,
  locale: Locale,
  fields: PostFields,
): string {
  const search = new URLSearchParams({
    format,
    locale,
    background: backgroundFor(template, fields.background),
  });
  const params: Record<string, string> = {
    ...sourceFor(template, fields),
    ...fields.texts[template],
    ...fields.texts.frame,
  };
  for (const [key, value] of Object.entries(params)) {
    search.set(key, value);
  }
  return `/post/${template}?${search.toString()}`;
}
