import type { ReactElement } from "react";
import { getMessages } from "next-intl/server";

import type { SiteKey } from "@iaeste/validators/site";

import type { PostQueryResult } from "./params";
import type { PostDefaults } from "./texts";
import type { Backdrop, PostBackground, PostFrame } from "./types";
import type { Media } from "@/lib/content";
import { contentFor } from "@/lib/content";
import { loadEmblem, loadPhoto } from "@/lib/og/assets";
import { eventTexts, experienceTexts, testimonialTexts } from "./content-texts";
import { libraryKeys, loadLibraryPhoto } from "./library";
import { renderPost } from "./templates";
import { FRAME_TEXTS, POST_TEXTS, resolveTexts } from "./texts";
import { OFFER_STRIP_WIDTH, POST_SIZES } from "./types";

type ParsedQuery = Extract<PostQueryResult, { ok: true }>;

/** Images sent with the request, checked and cropped, as data URIs. */
export interface PostUploads {
  /** The background, for `background=upload`. */
  image?: string;
  /** The offer's strips. */
  disciplinePhoto?: string;
  countryPhoto?: string;
}

export interface BuiltPost {
  element: ReactElement;
  /** Short ASCII name for the download's filename. */
  name: string;
}

const SQUARE = { width: 400, height: 400 };

function photoOf(media: Media | undefined, site: SiteKey, size: typeof SQUARE) {
  if (!media) return undefined;
  const source = media.sizes?.hero ?? media.sizes?.wide ?? media;
  return loadPhoto(source.url, site, size);
}

/**
 * The background a query asked for: `photo` is the content's own photo,
 * `library` the library's, and `upload` the image sent with the request;
 * each falls back to navy when there is none.
 */
async function backdropOf(
  background: PostBackground,
  upload: string | undefined,
  photo?: () => Promise<string | undefined> | undefined,
): Promise<Backdrop> {
  if (background === "blue" || background === "green")
    return { kind: "gradient", gradient: background };
  const src =
    background === "photo" || background === "library"
      ? await photo?.()
      : background === "upload"
        ? upload
        : undefined;
  return src ? { kind: "image", src } : { kind: "navy" };
}

const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

/**
 * The post's element for a validated query. Each text comes from the query,
 * else from the content `slug` names, else from the defaults, so any query
 * draws a post.
 */
export async function buildPost(
  parsed: ParsedQuery,
  site: SiteKey,
  frame: PostFrame,
  uploads: PostUploads = {},
): Promise<BuiltPost> {
  const upload = uploads.image;
  const { locale, format, background } = parsed.query;
  const content = contentFor(site);
  const defaults: PostDefaults = (await getMessages({ locale })).BrandPosts
    .defaults;
  const size = POST_SIZES[format];
  const framed: PostFrame = {
    ...frame,
    ...resolveTexts(FRAME_TEXTS, parsed.query, {
      brand: defaults.frame.brand,
      host: frame.host ?? "",
      handle: frame.handle ?? "",
    }),
  };

  switch (parsed.template) {
    case "experience": {
      const e = parsed.query.slug
        ? await content.getExperience(locale, parsed.query.slug)
        : undefined;
      const texts = resolveTexts(
        POST_TEXTS.experience,
        parsed.query,
        defaults.experience,
        e ? experienceTexts(e) : undefined,
      );
      return {
        name: e?.slug ?? slugify(texts.name),
        element: renderPost(
          "experience",
          {
            ...texts,
            layout: parsed.query.layout,
            backdrop: await backdropOf(background, upload, () =>
              photoOf(e?.photo, site, size),
            ),
          },
          framed,
        ),
      };
    }
    case "testimonial": {
      const e = parsed.query.slug
        ? await content.getExperience(locale, parsed.query.slug)
        : undefined;
      const texts = resolveTexts(
        POST_TEXTS.testimonial,
        parsed.query,
        defaults.testimonial,
        e ? testimonialTexts(e) : undefined,
      );
      return {
        name: e?.slug ?? slugify(texts.name),
        element: renderPost(
          "testimonial",
          {
            ...texts,
            photo: await photoOf(e?.photo, site, SQUARE),
            backdrop: await backdropOf(background, upload),
          },
          framed,
        ),
      };
    }
    case "offer": {
      const q = parsed.query;
      const texts = resolveTexts(POST_TEXTS.offer, q, defaults.offer);
      const strip = { width: OFFER_STRIP_WIDTH, height: size.height };
      return {
        name: slugify(`${texts.country} ${texts.discipline}`),
        element: renderPost(
          "offer",
          {
            ...texts,
            gradient: q.background,
            disciplinePhoto:
              uploads.disciplinePhoto ??
              (await loadLibraryPhoto(q.photo ?? libraryKeys[0], strip, true)),
            countryPhoto: uploads.countryPhoto,
          },
          // Green takes dark text, so the emblem goes navy with it.
          q.background === "green"
            ? { ...framed, emblem: await loadEmblem("navy") }
            : framed,
        ),
      };
    }
    case "event": {
      const ev = parsed.query.slug
        ? await content.getEvent(locale, parsed.query.slug)
        : undefined;
      const texts = resolveTexts(
        POST_TEXTS.event,
        parsed.query,
        defaults.event,
        ev ? eventTexts(ev, locale) : undefined,
      );
      return {
        name: ev?.slug ?? slugify(texts.title),
        element: renderPost(
          "event",
          {
            ...texts,
            backdrop: await backdropOf(background, upload, () =>
              photoOf(ev?.cover, site, size),
            ),
          },
          framed,
        ),
      };
    }
    case "announcement": {
      const q = parsed.query;
      const texts = resolveTexts(
        POST_TEXTS.announcement,
        q,
        defaults.announcement,
      );
      return {
        name: slugify(texts.headline),
        element: renderPost(
          "announcement",
          {
            ...texts,
            backdrop: await backdropOf(background, upload, () =>
              loadLibraryPhoto(q.photo ?? libraryKeys[0], size),
            ),
          },
          framed,
        ),
      };
    }
  }
}
