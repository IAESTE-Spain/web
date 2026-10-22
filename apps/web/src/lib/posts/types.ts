import type { PostTexts } from "./texts";

/**
 * Social media posts rendered from the site's content: the shapes the route
 * handler (`src/app/post/[template]/route.tsx`) passes to the Satori
 * templates in `./templates`.
 */

export const postTemplates = [
  "experience",
  "testimonial",
  "offer",
  "event",
  "announcement",
] as const;
export type PostTemplate = (typeof postTemplates)[number];

export const postFormats = ["feed", "story"] as const;
export type PostFormat = (typeof postFormats)[number];

/** Instagram's portrait feed post (4:5) and story (9:16). */
export const POST_SIZES = {
  feed: { width: 1080, height: 1350 },
  story: { width: 1080, height: 1920 },
} as const satisfies Record<PostFormat, { width: number; height: number }>;

/** IAESTE's offer gradients, as the internship programmes brand them. */
export const offerGradients = ["blue", "green"] as const;
export type OfferGradient = (typeof offerGradients)[number];

/**
 * What a post can sit on: the content's own photo, a photo from the site's
 * library, the navy look, one of the offer gradients or an image sent with
 * the request (POST only).
 */
export const postBackgrounds = [
  "photo",
  "library",
  "navy",
  ...offerGradients,
  "upload",
] as const;
export type PostBackground = (typeof postBackgrounds)[number];

/** The backgrounds each template offers, its default first. */
export const templateBackgrounds = {
  experience: ["photo", "navy", "blue", "green", "upload"],
  event: ["photo", "navy", "blue", "green", "upload"],
  testimonial: ["navy", "blue", "green", "upload"],
  offer: ["blue", "green"],
  announcement: ["library", "navy", "blue", "green", "upload"],
} as const satisfies Record<
  PostTemplate,
  readonly [PostBackground, ...PostBackground[]]
>;

/** The largest image the renderer takes as a background. */
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

/** A background resolved for rendering; `image` is a JPEG data URI. */
export type Backdrop =
  | { kind: "navy" }
  | { kind: "gradient"; gradient: OfferGradient }
  | { kind: "image"; src: string };

/** What every template gets besides its own data. */
export interface PostFrame {
  format: PostFormat;
  /** The white IAESTE emblem as a data URI. */
  emblem: string;
  /** The name beside the emblem, e.g. "IAESTE España". */
  brand?: string;
  /** The site's host without protocol, e.g. `iaeste.es`. */
  host?: string;
  /** The Instagram handle with its `@`, e.g. `@iaeste_spain`. */
  handle?: string;
}

/**
 * How an experience post is laid out: the name and place as a headline, or
 * the photo with a curved blue panel holding the name, countries and quote.
 */
export const experienceLayouts = ["headline", "portrait"] as const;
export type ExperienceLayout = (typeof experienceLayouts)[number];

export type ExperiencePost = PostTexts<"experience"> & {
  layout: ExperienceLayout;
  backdrop: Backdrop;
};

export type TestimonialPost = PostTexts<"testimonial"> & {
  /** JPEG data URI, square, for the round portrait. */
  photo?: string;
  backdrop: Backdrop;
};

export type OfferPost = PostTexts<"offer"> & {
  gradient: OfferGradient;
  /** JPEG data URIs for the strips beside the gradient, cropped to `OFFER_STRIP_WIDTH` wide. */
  disciplinePhoto?: string;
  countryPhoto?: string;
};

/** The width of the offer's photo strips, a fifth of the post as on IAESTE's offers. */
export const OFFER_STRIP_WIDTH = 216;

export type EventPost = PostTexts<"event"> & { backdrop: Backdrop };

/** A post typed from scratch, for anything that is not on the site. */
export type AnnouncementPost = PostTexts<"announcement"> & {
  backdrop: Backdrop;
};

export interface PostData {
  experience: ExperiencePost;
  testimonial: TestimonialPost;
  offer: OfferPost;
  event: EventPost;
  announcement: AnnouncementPost;
}
