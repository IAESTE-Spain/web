import type { Locale } from "@iaeste/validators/locale";

import type {
  PostBackground,
  PostFormat,
  PostTemplate,
} from "@/lib/posts/types";
import { templateBackgrounds } from "@/lib/posts/types";

/** What the studio's form holds, for every template at once. */
export interface PostFields {
  experience: string;
  event: string;
  /** The slug of the experience whose quote is used, or "" to type one. */
  source: string;
  quote: string;
  name: string;
  detail: string;
  discipline: string;
  /** ISO 3166-1 alpha-2. */
  country: string;
  duration: string;
  pay: string;
  /** `YYYY-MM-DD`. */
  deadline: string;
  /** Kept across templates; one a template lacks gives way to its default. */
  background: PostBackground;
}

/** The background a template shows for the studio's choice. */
export function backgroundFor(
  template: PostTemplate,
  chosen: PostBackground,
): PostBackground {
  const offered: readonly PostBackground[] = templateBackgrounds[template];
  return offered.includes(chosen) ? chosen : (offered[0] ?? chosen);
}

function queryFor(
  template: PostTemplate,
  f: PostFields,
): { params: Record<string, string>; required: string[] } {
  switch (template) {
    case "experience":
      return { params: { slug: f.experience }, required: ["slug"] };
    case "event":
      return { params: { slug: f.event }, required: ["slug"] };
    case "testimonial":
      return f.source
        ? { params: { slug: f.source }, required: ["slug"] }
        : {
            params: { quote: f.quote, name: f.name, detail: f.detail },
            required: ["quote", "name"],
          };
    case "offer":
      return {
        params: {
          discipline: f.discipline,
          country: f.country,
          duration: f.duration,
          pay: f.pay,
          deadline: f.deadline,
        },
        required: ["discipline", "country"],
      };
  }
}

/**
 * The path of the post renderer (`app/post/[template]`) for these fields, or
 * null while a field the template needs is still empty. With
 * `background=upload` the renderer needs the image too, sent by POST.
 */
export function postUrl(
  template: PostTemplate,
  format: PostFormat,
  locale: Locale,
  fields: PostFields,
): string | null {
  const { params, required } = queryFor(template, fields);
  if (required.some((key) => !params[key]?.trim())) return null;
  const search = new URLSearchParams({
    format,
    locale,
    background: backgroundFor(template, fields.background),
  });
  for (const [key, value] of Object.entries(params)) {
    if (value.trim()) search.set(key, value.trim());
  }
  return `/post/${template}?${search.toString()}`;
}
