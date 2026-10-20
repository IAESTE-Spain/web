import { z } from "zod";

import { defaultLocale, locales } from "@iaeste/validators/locale";

import type { PostTemplate } from "./types";
import { postFormats, postTemplates, templateBackgrounds } from "./types";

/** Blank strings count as absent, and surrounding whitespace never counts. */
const text = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) =>
  z.preprocess((v) => (v === "" ? undefined : v), text(max).optional());

const common = {
  format: z.enum(postFormats).default("feed"),
  locale: z.enum(locales).default(defaultLocale),
  download: z
    .string()
    .optional()
    .transform((v) => v === "1"),
};

const slug = text(200);

const background = <T extends PostTemplate>(template: T) =>
  z
    .enum(templateBackgrounds[template])
    .default(templateBackgrounds[template][0]);

const schemas = {
  experience: z.object({
    ...common,
    slug,
    background: background("experience"),
  }),
  testimonial: z
    .object({
      ...common,
      slug: optionalText(200),
      quote: optionalText(300),
      name: optionalText(80),
      detail: optionalText(100),
      background: background("testimonial"),
    })
    .refine(
      (v) =>
        v.slug !== undefined || (v.quote !== undefined && v.name !== undefined),
      { message: "Give either slug, or quote and name" },
    ),
  offer: z.object({
    ...common,
    discipline: text(90),
    country: z.string().regex(/^[A-Z]{2}$/, "Use an ISO 3166-1 alpha-2 code"),
    duration: optionalText(40),
    pay: optionalText(40),
    deadline: z.preprocess(
      (v) => (v === "" ? undefined : v),
      z.iso.date().optional(),
    ),
    background: background("offer"),
  }),
  event: z.object({ ...common, slug, background: background("event") }),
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
