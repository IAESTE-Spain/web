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
 * What a post can sit on: the content's own photo, the navy look, one of the
 * offer gradients or an image sent with the request (POST only).
 */
export const postBackgrounds = [
  "photo",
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
  offer: ["blue", "green", "navy", "upload"],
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
  /** The site's host without protocol, e.g. `iaeste.es`. */
  host: string;
  /** The Instagram handle with its `@`, e.g. `@iaeste_spain`. */
  handle?: string;
}

export interface ExperiencePost {
  person: string;
  /** What they did, e.g. "Internship in chemical engineering". */
  role?: string;
  /** Country name in the post's language. */
  country?: string;
  city?: string;
  hostOrganisation?: string;
  backdrop: Backdrop;
  /** The committee that sent them, e.g. "IAESTE LC Lleida". */
  committee?: string;
  /** e.g. "Experiencia" / "Experience", the small label on the post. */
  label: string;
}

export interface TestimonialPost {
  quote: string;
  person: string;
  /** One line under the name, e.g. "Prácticas en Alemania · Siemens". */
  detail?: string;
  /** JPEG data URI, square, for the round portrait. */
  photo?: string;
  backdrop: Backdrop;
  label: string;
}

export interface OfferPost {
  discipline: string;
  /** Country name in the post's language. */
  country: string;
  duration?: string;
  pay?: string;
  /** Already formatted for display, e.g. "15 de noviembre". */
  deadline?: string;
  backdrop: Backdrop;
  labels: {
    /** e.g. "Prácticas en {country}" already filled in. */
    heading: string;
    duration: string;
    pay: string;
    deadline: string;
    /** e.g. "Solicítala en iaeste.es". */
    cta: string;
  };
}

export interface EventPost {
  title: string;
  /** Already formatted, e.g. "jue 14 nov". */
  date: string;
  /** Already formatted, e.g. "18:00". */
  time?: string;
  place: string;
  city?: string;
  committee?: string;
  backdrop: Backdrop;
  label: string;
}

export interface PostData {
  experience: ExperiencePost;
  testimonial: TestimonialPost;
  offer: OfferPost;
  event: EventPost;
}
