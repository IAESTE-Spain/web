import type {
  ContentSource,
  FaqCategory,
  ListOptions,
  Locale,
  StaticPageKey,
} from "../types";
import { isListingPage, listingPage } from "../listing-pages";
import { byPublishedDesc, sortEvents } from "../sort";
import { committees } from "./committees";
import { eventsFor } from "./events";
import { experiencesFor } from "./experiences";
import { faqsFor } from "./faqs";
import { pagesCa } from "./pages-ca";
import { pagesEn } from "./pages-en";
import { pagesEs } from "./pages-es";
import { postsFor } from "./posts";
import { homeFor, settingsFor } from "./site";

function limit<T>(items: T[], options?: ListOptions): T[] {
  return options?.limit === undefined ? items : items.slice(0, options.limit);
}

const pages = { es: pagesEs, en: pagesEn, ca: pagesCa };

/**
 * In-memory content for tests and for working on the site without a running
 * CMS (`CONTENT_SOURCE=fixtures`).
 */
export const fixtureSource: ContentSource = {
  getSiteSettings: (locale) => Promise.resolve(settingsFor(locale)),
  getHomePage: (locale) => Promise.resolve(homeFor(locale)),
  getStaticPage: (key: StaticPageKey, locale: Locale) =>
    Promise.resolve(
      isListingPage(key)
        ? listingPage(key, locale)
        : { key, updatedAt: "2026-09-24", ...pages[locale][key] },
    ),

  listExperiences: (locale, options) =>
    Promise.resolve(
      limit(
        experiencesFor(locale)
          .filter((doc) => !options?.featured || doc.featured)
          .sort(byPublishedDesc),
        options,
      ),
    ),
  getExperience: (locale, slug) =>
    Promise.resolve(
      experiencesFor(locale).find((e) => e.slug === slug) ?? null,
    ),

  listPosts: (locale, options) =>
    Promise.resolve(limit(postsFor(locale).sort(byPublishedDesc), options)),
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
