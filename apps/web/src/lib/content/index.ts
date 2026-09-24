import { connection } from "next/server";

import { env } from "@iaeste/env/web";
import { locales } from "@iaeste/validators/locale";

import type {
  ContentSource,
  DetailCollection,
  Locale,
  SiteSettings,
} from "./types";
import { fixtureSource } from "./fixtures";

export type * from "./types";

/**
 * Which backend is active: `CONTENT_SOURCE`, or by default the CMS in
 * production and the fixtures in development and tests.
 */
export function contentSourceName(): "cms" | "fixtures" {
  return (
    env.CONTENT_SOURCE ?? (env.NODE_ENV === "production" ? "cms" : "fixtures")
  );
}

/**
 * Whether pages can be rendered at build time. Fixture content is always
 * there; the CMS may not be (CI, image builds), so with the CMS every page
 * renders on its first request and is then cached and revalidated by tag.
 */
export const prerenderAtBuild = () => contentSourceName() === "fixtures";

/**
 * Opts a route out of build-time rendering when content comes from the CMS.
 * For routes without params (sitemap), where `generateStaticParams` cannot.
 */
export async function renderAtRequestTime(): Promise<void> {
  if (!prerenderAtBuild()) await connection();
}

let payload: Promise<ContentSource> | undefined;

/** The Payload source is loaded on demand: it is server-only. */
function source(): Promise<ContentSource> {
  if (contentSourceName() === "fixtures") return Promise.resolve(fixtureSource);
  payload ??= import("./payload").then((module) => module.payloadSource);
  return payload;
}

/** The content backend the site reads from. Pages only ever use this. */
export const content: ContentSource = {
  getSiteSettings: async (...args) => (await source()).getSiteSettings(...args),
  getHomePage: async (...args) => (await source()).getHomePage(...args),
  getStaticPage: async (...args) => (await source()).getStaticPage(...args),
  listExperiences: async (...args) => (await source()).listExperiences(...args),
  getExperience: async (...args) => (await source()).getExperience(...args),
  listPosts: async (...args) => (await source()).listPosts(...args),
  getPost: async (...args) => (await source()).getPost(...args),
  listEvents: async (...args) => (await source()).listEvents(...args),
  getEvent: async (...args) => (await source()).getEvent(...args),
  listCommittees: async (...args) => (await source()).listCommittees(...args),
  listFaqs: async (...args) => (await source()).listFaqs(...args),
  listTeam: async (...args) => (await source()).listTeam(...args),
};

interface Localizable {
  slug: string;
  slugs: Record<Locale, string>;
}

async function listFor(
  collection: DetailCollection,
  locale: Locale,
): Promise<Localizable[]> {
  switch (collection) {
    case "experiences":
      return content.listExperiences(locale);
    case "blog":
      return content.listPosts(locale);
    case "events":
      return content.listEvents(locale);
  }
}

/**
 * Finds a document by a slug from any locale and returns its slug in
 * `locale`. Used when a visitor switches language on a detail page: the URL
 * keeps the old slug, and the page redirects to the translated one.
 */
export async function findTranslatedSlug(
  collection: DetailCollection,
  locale: Locale,
  slug: string,
): Promise<string | null> {
  const docs = await listFor(collection, locale);
  const match = docs.find((doc) =>
    locales.some((other) => doc.slugs[other] === slug),
  );
  return match ? match.slugs[locale] : null;
}

/**
 * Site settings for the layout (footer, structured data). When the CMS is
 * unreachable the header and footer still render, with the contact details
 * left out, and the page's own error boundary explains the problem.
 */
export async function loadSiteSettings(locale: Locale): Promise<SiteSettings> {
  try {
    return await content.getSiteSettings(locale);
  } catch (error) {
    console.error("Site settings unavailable", error);
    return {
      name: "IAESTE",
      description: "",
      emails: { general: "" },
      socials: [],
      footer: {},
    };
  }
}
