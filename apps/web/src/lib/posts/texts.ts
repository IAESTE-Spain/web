import type { PostTemplate } from "./types";

interface TextSpec {
  max: number;
  /** The post is built around it, so a blank one falls back to its default. */
  required?: true;
}

/**
 * Every piece of text each template draws, in the order the studio lists
 * them, with the longest value the renderer takes. Defaults live in the
 * messages under `BrandPosts.defaults`.
 */
export const POST_TEXTS = {
  experience: {
    name: { max: 60, required: true },
    label: { max: 40 },
    place: { max: 70 },
    role: { max: 100 },
    committee: { max: 60 },
    organisation: { max: 80 },
    home: { max: 40 },
    country: { max: 40 },
    quote: { max: 300 },
    tagline: { max: 40 },
  },
  testimonial: {
    quote: { max: 300, required: true },
    name: { max: 80, required: true },
    detail: { max: 100 },
    label: { max: 40 },
  },
  offer: {
    discipline: { max: 90, required: true },
    country: { max: 60, required: true },
    internshipIn: { max: 40 },
    payLabel: { max: 40 },
    pay: { max: 40 },
    durationLabel: { max: 40 },
    duration: { max: 40 },
    deadlineLabel: { max: 40 },
    deadline: { max: 40 },
    referenceLabel: { max: 40 },
    reference: { max: 24 },
  },
  event: {
    title: { max: 120, required: true },
    label: { max: 40 },
    date: { max: 40 },
    time: { max: 20 },
    place: { max: 100 },
    where: { max: 100 },
  },
  announcement: {
    headline: { max: 70, required: true },
    italic: { max: 70 },
    lead: { max: 140 },
    chip: { max: 40 },
  },
} as const satisfies Record<PostTemplate, Record<string, TextSpec>>;

/** The texts around every template: the name by the emblem and the footer. */
export const FRAME_TEXTS = {
  brand: { max: 40 },
  host: { max: 60 },
  handle: { max: 40 },
} as const satisfies Record<string, TextSpec>;

/** The experience texts each layout draws. */
export const EXPERIENCE_LAYOUT_TEXTS = {
  headline: ["name", "label", "place", "role", "committee", "organisation"],
  portrait: ["name", "home", "country", "quote", "tagline"],
} as const;

type Spec = Record<string, TextSpec>;

export type TextKey<T extends PostTemplate> = keyof (typeof POST_TEXTS)[T] &
  string;
export type FrameTextKey = keyof typeof FRAME_TEXTS;

/** Resolved texts: what a template needs is always there, the rest may be left out. */
export type ResolvedTexts<S extends Spec> = {
  [K in keyof S]: S[K] extends { required: true } ? string : string | undefined;
};
export type PostTexts<T extends PostTemplate> = ResolvedTexts<
  (typeof POST_TEXTS)[T]
>;

/** Values as the studio holds and sends them, one string per text. */
export type TextValues<S extends Spec> = Record<keyof S & string, string>;

/**
 * The texts to draw. One missing from the request is the content's own text,
 * or the default where the content has none. One sent or stored blank is left
 * out, unless the template needs it, when the content's text or the default
 * stands in.
 */
export function resolveTexts<S extends Spec>(
  spec: S,
  given: Partial<Record<keyof S, string | undefined>>,
  defaults: TextValues<S>,
  content: Partial<TextValues<S>> = {},
): ResolvedTexts<S> {
  const out: Partial<Record<keyof S, string | undefined>> = {};
  for (const key of Object.keys(spec) as (keyof S & string)[]) {
    const own = (content[key] ?? defaults[key]).trim();
    const value = given[key]?.trim() ?? own;
    out[key] =
      value || (spec[key]?.required ? own || defaults[key].trim() : undefined);
  }
  // Required keys always resolve: the defaults fill every one of them.
  return out as ResolvedTexts<S>;
}

/** The defaults in `BrandPosts.defaults`: every text, and the brand by the emblem. */
export type PostDefaults = {
  [T in PostTemplate]: TextValues<(typeof POST_TEXTS)[T]>;
} & { frame: { brand: string } };
