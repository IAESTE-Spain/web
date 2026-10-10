import type {
  CommitteeRef,
  ContentSource,
  FaqCategory,
  ListOptions,
  Locale,
  SiteScope,
  StaticPageKey,
} from "../types";
import type { FixturePost } from "./committee-examples";
import { committeeHome, committeeStaticPage } from "../committee";
import { isListingPage, listingPage } from "../listing-pages";
import { byPublishedDesc, sortEvents } from "../sort";
import {
  committeeEventsFor,
  committeeExperiencesFor,
  committeePostsFor,
  teamFor,
} from "./committee-examples";
import { committeePagesFor, committeeSitesFor } from "./committee-sites";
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

interface Owned {
  committee?: CommitteeRef;
  alsoOnNational?: boolean;
}

/** The same rule as the CMS reads (`../payload/sites.ts`). */
function shownOn(
  scope: SiteScope,
  kind: "posts" | "experiences" | "events" | "team",
) {
  return (doc: Owned): boolean => {
    if (scope.kind === "committee") return doc.committee?.slug === scope.slug;
    if (kind === "team") return !doc.committee;
    return !doc.committee || Boolean(doc.alsoOnNational);
  };
}

/** What `scope` shows of `docs`, without the flag the CMS keeps to itself. */
function scoped<T extends Owned>(
  docs: T[],
  scope: SiteScope,
  kind: "posts" | "experiences" | "events",
): Omit<T, "alsoOnNational">[] {
  return docs
    .filter(shownOn(scope, kind))
    .map(({ alsoOnNational: _, ...doc }) => doc);
}

/**
 * In-memory content for tests and for working on the site without a running
 * CMS (`CONTENT_SOURCE=fixtures`), for one site.
 */
export function fixtureSource(scope: SiteScope): ContentSource {
  const site = (locale: Locale) =>
    scope.kind === "committee"
      ? (committeeSitesFor(locale).find(
          (entry) => entry.committee.slug === scope.slug,
        ) ?? null)
      : null;
  const requireSite = (locale: Locale) => {
    const found = site(locale);
    if (!found) throw new Error(`No committee site: ${JSON.stringify(scope)}`);
    return found;
  };

  /** The pages of the committee in scope; a committee page has no home elsewhere. */
  const pagesOf = (locale: Locale) =>
    committeePagesFor(locale)
      .filter(
        (page) =>
          scope.kind === "committee" && page.committeeSlug === scope.slug,
      )
      .map(({ committeeSlug: _, ...page }) => page);

  const experiences = (locale: Locale) =>
    scoped(
      [...experiencesFor(locale), ...committeeExperiencesFor(locale)],
      scope,
      "experiences",
    );
  const posts = (locale: Locale) => {
    const all: FixturePost[] = [
      ...postsFor(locale),
      ...committeePostsFor(locale),
    ];
    return scoped(all, scope, "posts");
  };
  const events = (locale: Locale) =>
    scoped(
      [...eventsFor(locale), ...committeeEventsFor(locale)],
      scope,
      "events",
    );

  return {
    getCommitteeSite: (locale) => Promise.resolve(site(locale)),
    listCommitteeSites: () =>
      Promise.resolve(
        committeeSitesFor("es").map((entry) => entry.committee.slug),
      ),
    // Like the CMS, a page is found by its slug in `locale` or in Spanish.
    getCommitteePage: (locale, slug) =>
      Promise.resolve(
        pagesOf(locale).find(
          (page) => page.slug === slug || page.slugs.es === slug,
        ) ?? null,
      ),
    listCommitteePages: (locale) =>
      Promise.resolve(
        pagesOf(locale)
          .map(({ id, title, slug, slugs, updatedAt }) => ({
            id,
            title,
            slug,
            slugs,
            updatedAt,
          }))
          .sort((a, b) => a.title.localeCompare(b.title, locale)),
      ),

    getSiteSettings: (locale) => {
      const national = settingsFor(locale);
      const found = site(locale);
      if (!found) return Promise.resolve(national);
      const { committee } = found;
      return Promise.resolve({
        name: committee.name,
        description: committee.description ?? "",
        emails: { general: committee.email ?? national.emails.general },
        socials: committee.socials,
        applicationUrl: national.applicationUrl,
        footer: {
          about: committee.description,
          legalName: national.footer.legalName,
        },
      });
    },
    getHomePage: (locale) =>
      Promise.resolve(
        scope.kind === "committee"
          ? committeeHome(requireSite(locale))
          : homeFor(locale),
      ),
    getStaticPage: (key: StaticPageKey, locale: Locale) => {
      if (isListingPage(key)) {
        return Promise.resolve(
          listingPage(key, locale, site(locale)?.committee),
        );
      }
      if (
        scope.kind === "committee" &&
        (key === "about" || key === "get-involved")
      ) {
        return Promise.resolve(committeeStaticPage(requireSite(locale), key));
      }
      return Promise.resolve({
        key,
        updatedAt: "2026-09-24",
        ...pages[locale][key],
      });
    },

    listExperiences: (locale, options) =>
      Promise.resolve(
        limit(
          experiences(locale)
            .filter((doc) => !options?.featured || doc.featured)
            .sort(byPublishedDesc),
          options,
        ),
      ),
    getExperience: (locale, slug) =>
      Promise.resolve(experiences(locale).find((e) => e.slug === slug) ?? null),

    listPosts: (locale, options) =>
      Promise.resolve(limit(posts(locale).sort(byPublishedDesc), options)),
    getPost: (locale, slug) =>
      Promise.resolve(posts(locale).find((p) => p.slug === slug) ?? null),

    listEvents: (locale, options) =>
      Promise.resolve(limit(sortEvents(events(locale)), options)),
    getEvent: (locale, slug) =>
      Promise.resolve(events(locale).find((e) => e.slug === slug) ?? null),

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
    listTeam: (locale) =>
      Promise.resolve(
        teamFor(locale)
          .filter(shownOn(scope, "team"))
          .map(({ committee: _, ...member }) => member),
      ),
  };
}
