import { z } from "zod";

import { defaultLocale, locales } from "@iaeste/validators/locale";

import type { PostTemplate } from "./types";
import { libraryKeys } from "./library";
import { FRAME_TEXTS, POST_TEXTS } from "./texts";
import {
  experienceLayouts,
  postFormats,
  postTemplates,
  templateBackgrounds,
} from "./types";

const common = {
  format: z.enum(postFormats).default("feed"),
  locale: z.enum(locales).default(defaultLocale),
  download: z
    .string()
    .optional()
    .transform((v) => v === "1"),
  ...textShape(FRAME_TEXTS),
};

/** A blank slug is no slug: the post then draws its texts and defaults alone. */
const slug = z.preprocess(
  (v) => (v === "" ? undefined : v),
  z.string().trim().max(200).optional(),
);

/** A photo from the site's library, by its key. */
const photo = z.preprocess(
  (v) => (v === "" ? undefined : v),
  z.enum(libraryKeys).optional(),
);

const background = <T extends PostTemplate>(template: T) =>
  z
    .enum(templateBackgrounds[template])
    .default(templateBackgrounds[template][0]);

/**
 * One optional string per text. A blank one stays "", which tells the
 * renderer to leave it out rather than fall back to the default.
 */
function textShape<S extends Record<string, { max: number }>>(
  spec: S,
): { [K in keyof S]: z.ZodOptional<z.ZodString> } {
  const shape: Partial<Record<keyof S, z.ZodOptional<z.ZodString>>> = {};
  for (const [key, { max }] of Object.entries(spec) as [
    keyof S,
    { max: number },
  ][]) {
    shape[key] = z.string().max(max).optional();
  }
  return shape as { [K in keyof S]: z.ZodOptional<z.ZodString> };
}

/**
 * `slug` picks the content behind a post: its photo, and the texts the
 * request leaves out. Every text can be sent to replace the content's.
 */
const schemas = {
  experience: z.object({
    ...common,
    ...textShape(POST_TEXTS.experience),
    slug,
    layout: z.enum(experienceLayouts).default("headline"),
    background: background("experience"),
  }),
  testimonial: z.object({
    ...common,
    ...textShape(POST_TEXTS.testimonial),
    slug,
    background: background("testimonial"),
  }),
  offer: z.object({
    ...common,
    ...textShape(POST_TEXTS.offer),
    /** The discipline strip, unless an image is sent with the request. */
    photo,
    background: background("offer"),
  }),
  event: z.object({
    ...common,
    ...textShape(POST_TEXTS.event),
    slug,
    background: background("event"),
  }),
  announcement: z.object({
    ...common,
    ...textShape(POST_TEXTS.announcement),
    /** For `background=library`; the library's first photo if not given. */
    photo,
    background: background("announcement"),
  }),
} satisfies Record<PostTemplate, z.ZodType>;

type Parsed = {
  [T in PostTemplate]: { template: T; query: z.output<(typeof schemas)[T]> };
}[PostTemplate];

export type PostQueryResult =
  ({ ok: true } & Parsed) | { ok: false; error: string };

export function parsePostQuery(
  template: string,
  params: URLSearchParams,
): PostQueryResult {
  if (!(postTemplates as readonly string[]).includes(template))
    return { ok: false, error: "Unknown template" };
  const raw = Object.fromEntries(params);
  // The overloads can't correlate `template` with its schema, so parse per case.
  const result = (() => {
    switch (template as PostTemplate) {
      case "experience":
        return wrap("experience", schemas.experience.safeParse(raw));
      case "testimonial":
        return wrap("testimonial", schemas.testimonial.safeParse(raw));
      case "offer":
        return wrap("offer", schemas.offer.safeParse(raw));
      case "event":
        return wrap("event", schemas.event.safeParse(raw));
      case "announcement":
        return wrap("announcement", schemas.announcement.safeParse(raw));
    }
  })();
  return result;
}

function wrap<T extends PostTemplate>(
  template: T,
  parsed: z.ZodSafeParseResult<z.output<(typeof schemas)[T]>>,
): PostQueryResult {
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path.length ? issue.path.join(".") : "query";
    return {
      ok: false,
      error: `Invalid ${field}: ${issue?.message ?? "bad value"}`,
    };
  }
  return { ok: true, template, query: parsed.data } as PostQueryResult;
}
