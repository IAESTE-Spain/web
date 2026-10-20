import type { ReactElement } from "react";
import { getTranslations } from "next-intl/server";

import type { SiteKey } from "@iaeste/validators/site";

import type { PostQueryResult } from "./params";
import type { Backdrop, PostBackground, PostFrame } from "./types";
import type { Media } from "@/lib/content";
import { timeZone } from "@/i18n/routing";
import { contentFor } from "@/lib/content";
import { loadPhoto } from "@/lib/og/assets";
import { absoluteUrl } from "@/lib/site";
import { renderPost } from "./templates";
import { POST_SIZES } from "./types";

type ParsedQuery = Extract<PostQueryResult, { ok: true }>;

export interface BuiltPost {
  element: ReactElement;
  /** Short ASCII name for the download's filename. */
  name: string;
}

const SQUARE = { width: 400, height: 400 };

function photoOf(media: Media | undefined, site: SiteKey, size: typeof SQUARE) {
  if (!media) return undefined;
  const source = media.sizes?.hero ?? media.sizes?.wide ?? media;
  return loadPhoto(absoluteUrl(source.url, site), size);
}

/**
 * The background a query asked for: `photo` is the content's own photo and
 * `upload` the image sent with the request; either falls back to navy when
 * there is none.
 */
async function backdropOf(
  background: PostBackground,
  upload: string | undefined,
  photo?: () => Promise<string | undefined> | undefined,
): Promise<Backdrop> {
  if (background === "blue" || background === "green")
    return { kind: "gradient", gradient: background };
  const src =
    background === "photo"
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
 * The post's element for a validated query, or null when its slug is unknown.
 * `upload` is the checked background image as a data URI, if one was sent.
 */
export async function buildPost(
  parsed: ParsedQuery,
  site: SiteKey,
  frame: PostFrame,
  upload?: string,
): Promise<BuiltPost | null> {
  const { locale, format, background } = parsed.query;
  const content = contentFor(site);
  const t = await getTranslations({ locale, namespace: "PostImage" });
  const size = POST_SIZES[format];

  switch (parsed.template) {
    case "experience": {
      const e = await content.getExperience(locale, parsed.query.slug);
      if (!e) return null;
      return {
        name: parsed.query.slug,
        element: renderPost(
          "experience",
          {
            person: e.person,
            role: e.role,
            country: e.country,
            city: e.city,
            hostOrganisation: e.hostOrganisation,
            backdrop: await backdropOf(background, upload, () =>
              photoOf(e.photo, site, size),
            ),
            committee: e.committee?.name,
            label: t("experience"),
          },
          frame,
        ),
      };
    }
    case "testimonial": {
      const { slug, quote, name, detail } = parsed.query;
      if (slug === undefined) {
        return {
          name: slugify(name ?? ""),
          element: renderPost(
            "testimonial",
            {
              quote: quote ?? "",
              person: name ?? "",
              detail,
              backdrop: await backdropOf(background, upload),
              label: t("testimonial"),
            },
            frame,
          ),
        };
      }
      const e = await content.getExperience(locale, slug);
      if (!e) return null;
      return {
        name: slug,
        element: renderPost(
          "testimonial",
          {
            quote: e.quote,
            person: e.person,
            detail:
              [e.role, e.country, e.hostOrganisation]
                .filter(Boolean)
                .join(" · ") || undefined,
            photo: await photoOf(e.photo, site, SQUARE),
            backdrop: await backdropOf(background, upload),
            label: t("testimonial"),
          },
          frame,
        ),
      };
    }
    case "offer": {
      const q = parsed.query;
      const country =
        new Intl.DisplayNames([locale], { type: "region" }).of(q.country) ??
        q.country;
      const deadline = q.deadline
        ? new Intl.DateTimeFormat(locale, {
            day: "numeric",
            month: "long",
            timeZone: "UTC",
          }).format(new Date(`${q.deadline}T00:00:00Z`))
        : undefined;
      return {
        name: `${q.country.toLowerCase()}-${slugify(q.discipline)}`,
        element: renderPost(
          "offer",
          {
            discipline: q.discipline,
            country,
            duration: q.duration,
            pay: q.pay,
            deadline,
            backdrop: await backdropOf(background, upload),
            labels: {
              heading: t("offerHeading", { country }),
              duration: t("duration"),
              pay: t("pay"),
              deadline: t("deadline"),
              cta: t("cta", { host: frame.host }),
            },
          },
          frame,
        ),
      };
    }
    case "event": {
      const ev = await content.getEvent(locale, parsed.query.slug);
      if (!ev) return null;
      const when = new Date(ev.startsAt);
      const part = (options: Intl.DateTimeFormatOptions) =>
        new Intl.DateTimeFormat(locale, { ...options, timeZone }).format(when);
      return {
        name: parsed.query.slug,
        element: renderPost(
          "event",
          {
            title: ev.title,
            date: part({ weekday: "short", day: "numeric", month: "short" }),
            time: part({ hour: "2-digit", minute: "2-digit" }),
            place: ev.place,
            city: ev.city,
            committee: ev.committee?.name,
            backdrop: await backdropOf(background, upload, () =>
              photoOf(ev.cover, site, size),
            ),
            label: t("event"),
          },
          frame,
        ),
      };
    }
  }
}
