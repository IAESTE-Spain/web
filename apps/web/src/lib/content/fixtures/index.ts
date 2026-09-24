import type {
  ContentSource,
  EventItem,
  FaqCategory,
  ListOptions,
  Locale,
  StaticPageKey,
} from "../types";
import { committees } from "./committees";
import { eventsFor } from "./events";
import { experiencesFor } from "./experiences";
import { faqsFor } from "./faqs";
import { pagesEn } from "./pages-en";
import { pagesEs } from "./pages-es";
import { postsFor } from "./posts";
import { homeFor, settingsFor } from "./site";

function limit<T>(items: T[], options?: ListOptions): T[] {
  return options?.limit === undefined ? items : items.slice(0, options.limit);
}

function byDateDesc<T extends { publishedAt: string }>(a: T, b: T) {
  return b.publishedAt.localeCompare(a.publishedAt);
}

/** Upcoming soonest first, then past newest first. */
export function sortEvents(events: EventItem[], now = new Date()) {
  const time = now.toISOString();
  const upcoming = events
    .filter((event) => (event.endsAt ?? event.startsAt) >= time)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const past = events
    .filter((event) => (event.endsAt ?? event.startsAt) < time)
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  return [...upcoming, ...past];
}

const pages = { es: pagesEs, en: pagesEn };

/** In-memory content used until the CMS is wired in. */
export const fixtureSource: ContentSource = {
  getSiteSettings: (locale) => Promise.resolve(settingsFor(locale)),
  getHomePage: (locale) => Promise.resolve(homeFor(locale)),
  getStaticPage: (key: StaticPageKey, locale: Locale) =>
    Promise.resolve({ key, updatedAt: "2026-09-24", ...pages[locale][key] }),

  listExperiences: (locale, options) =>
    Promise.resolve(limit(experiencesFor(locale).sort(byDateDesc), options)),
  getExperience: (locale, slug) =>
    Promise.resolve(
      experiencesFor(locale).find((e) => e.slug === slug) ?? null,
    ),

  listPosts: (locale, options) =>
    Promise.resolve(limit(postsFor(locale).sort(byDateDesc), options)),
  getPost: (locale, slug) =>
    Promise.resolve(postsFor(locale).find((p) => p.slug === slug) ?? null),

  listEvents: (locale, options) =>
    Promise.resolve(limit(sortEvents(eventsFor(locale)), options)),
  getEvent: (locale, slug) =>
    Promise.resolve(eventsFor(locale).find((e) => e.slug === slug) ?? null),

  listCommittees: () =>
    Promise.resolve(
      committees
        .filter((committee) => committee.active)
        .sort((a, b) => a.city.localeCompare(b.city, "es")),
    ),
  listFaqs: (locale, category?: FaqCategory) =>
    Promise.resolve(
      faqsFor(locale).filter(
        (faq) => category === undefined || faq.category === category,
      ),
    ),
  listTeam: () => Promise.resolve([]),
};
