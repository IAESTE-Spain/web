import { committeeEvents } from "@iaeste/content-seed/committee-events";
import { committeeExperiences } from "@iaeste/content-seed/committee-experiences";
import { committeePosts } from "@iaeste/content-seed/committee-posts";
import { IMAGES } from "@iaeste/content-seed/images";
import { postBody } from "@iaeste/content-seed/posts";

import type {
  CommitteeRef,
  EventItem,
  Experience,
  Locale,
  Post,
  TeamMember,
} from "../types";
import type { LocalizedDoc } from "./helpers";
import { countryName } from "../payload/collections";
import { lexicalToBlocks } from "../payload/lexical";
import { committeeRef } from "./committees";
import { localizeDoc, p, rich } from "./helpers";
import { image } from "./media";

/**
 * Development fixtures owned by the Lleida committee, so its site has
 * something to render: the posts, events and testimonial the CMS seed
 * publishes for it (`@iaeste/content-seed/committee-*`), plus placeholder
 * team members, since the seed names no people.
 */
const UPDATED_AT = "2026-10-08";

/** A post the national office also lists on the national blog. */
export type FixturePost = Post & { alsoOnNational?: boolean };

/** A testimonial the committee ticks for the national site or not. */
export type FixtureExperience = Experience & { alsoOnNational: boolean };

/** A team member, with the committee whose page lists them. */
export type FixtureTeamMember = TeamMember & { committee?: CommitteeRef };

const lleida = committeeRef("lleida");

const PHOTO_ALT = {
  es: "Fondo decorativo azul marino con el emblema de IAESTE",
  en: "Decorative navy background with the IAESTE emblem",
  ca: "Fons decoratiu blau marí amb l'emblema d'IAESTE",
} satisfies Record<Locale, string>;

const team: LocalizedDoc<FixtureTeamMember>[] = [
  {
    id: "team-sample-lleida-1",
    name: {
      es: "Ejemplo: persona del equipo",
      en: "Example: team member",
      ca: "Exemple: persona de l'equip",
    },
    role: {
      es: "Cargo de ejemplo",
      en: "Example role",
      ca: "Càrrec d'exemple",
    },
    committee: lleida,
  },
  {
    id: "team-sample-lleida-2",
    name: {
      es: "Ejemplo: otra persona del equipo",
      en: "Example: another team member",
      ca: "Exemple: una altra persona de l'equip",
    },
    role: {
      es: "Cargo de ejemplo",
      en: "Example role",
      ca: "Càrrec d'exemple",
    },
    committee: lleida,
    photo: {
      es: {
        url: "/images/placeholder-card-4.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 1200,
        height: 750,
      },
      en: {
        url: "/images/placeholder-card-4.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 1200,
        height: 750,
      },
      ca: {
        url: "/images/placeholder-card-4.jpg",
        alt: PHOTO_ALT.ca,
        width: 1200,
        height: 750,
      },
    },
  },
];

export function committeeEventsFor(locale: Locale): EventItem[] {
  return committeeEvents.map((event, index) => ({
    id: `event-lleida-${String(index + 1)}`,
    slug: event.slug[locale],
    slugs: event.slug,
    title: event.title[locale],
    excerpt: event.excerpt[locale],
    startsAt: event.startsAt,
    place: event.place[locale],
    city: event.city,
    committee: committeeRef(event.committeeSlug),
    cover: image(IMAGES[event.photo], locale),
    body: rich(...event.body[locale].map((text) => p(text))),
    updatedAt: UPDATED_AT,
  }));
}

export function committeePostsFor(locale: Locale): FixturePost[] {
  return committeePosts.map((post, index) => ({
    id: `post-lleida-${String(index + 1)}`,
    slug: post.slug[locale],
    slugs: post.slug,
    title: post.title[locale],
    excerpt: post.excerpt[locale],
    tags: post.tags.map((tag) => tag[locale]),
    cover: image(IMAGES[post.photo], locale),
    body: lexicalToBlocks(postBody(post.body[locale]), ""),
    publishedAt: post.publishedAt,
    updatedAt: UPDATED_AT,
    committee: committeeRef(post.committeeSlug),
    alsoOnNational: post.alsoOnNational,
  }));
}

export function committeeExperiencesFor(locale: Locale): FixtureExperience[] {
  return committeeExperiences.map((story, index) => ({
    kind: "internship",
    id: `exp-lleida-${String(index + 1)}`,
    slug: story.slug[locale],
    slugs: story.slug,
    title: story.title[locale],
    person: story.studentName,
    role: story.role[locale],
    hostOrganisation: story.hostCompany,
    countryCode: "ES",
    country: countryName("ES", locale),
    committeeSlug: story.committeeSlug,
    committee: committeeRef(story.committeeSlug),
    photo: image(story.photo, locale),
    quote: story.quote[locale],
    excerpt: story.excerpt[locale],
    body: rich(...story.body[locale].map((text) => p(text))),
    publishedAt: story.publishedAt,
    updatedAt: UPDATED_AT,
    alsoOnNational: story.alsoOnNational,
  }));
}

export function teamFor(locale: Locale): FixtureTeamMember[] {
  return team.map((fixture) => localizeDoc(fixture, locale));
}
