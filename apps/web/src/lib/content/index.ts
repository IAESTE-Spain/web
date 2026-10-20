import { connection } from "next/server";

import type { SiteKey } from "@iaeste/validators/site";
import { env } from "@iaeste/env/web";
import { locales } from "@iaeste/validators/locale";
import { isCommitteeSite } from "@iaeste/validators/site";

import type {
  ContentSource,
  DetailCollection,
  Locale,
  SiteScope,
  SiteSettings,
} from "./types";
import { currentSiteKey } from "../sites/current";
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

type SourceFactory = (scope: SiteScope) => ContentSource;

let payload: Promise<SourceFactory> | undefined;

/** The Payload source is loaded on demand: it is server-only. */
function factory(): Promise<SourceFactory> {
  if (contentSourceName() === "fixtures") return Promise.resolve(fixtureSource);
  payload ??= import("./payload").then((module) => module.payloadSource);
  return payload;
}

export function scopeOf(site: SiteKey): SiteScope {
  return isCommitteeSite(site)
    ? { kind: "committee", slug: site }
    : { kind: "national" };
}

/**
 * The content of one site. Route handlers and server actions pass the site
 * they read from the host; pages use `siteContent()`.
 */
export function contentFor(site: SiteKey): ContentSource {
  const scope = scopeOf(site);
  const source = async () => (await factory())(scope);
  return {
    getCommitteeSite: async (...args) =>
      (await source()).getCommitteeSite(...args),
    listCommitteeSites: async () => (await source()).listCommitteeSites(),
    getCommitteePage: async (...args) =>
      (await source()).getCommitteePage(...args),
    listCommitteePages: async (...args) =>
      (await source()).listCommitteePages(...args),
    getSiteSettings: async (...args) =>
      (await source()).getSiteSettings(...args),
    getHomePage: async (...args) => (await source()).getHomePage(...args),
    getStaticPage: async (...args) => (await source()).getStaticPage(...args),
    listExperiences: async (...args) =>
      (await source()).listExperiences(...args),
    getExperience: async (...args) => (await source()).getExperience(...args),
    listPosts: async (...args) => (await source()).listPosts(...args),
    getPost: async (...args) => (await source()).getPost(...args),
    listEvents: async (...args) => (await source()).listEvents(...args),
    getEvent: async (...args) => (await source()).getEvent(...args),
    listCommittees: async (...args) => (await source()).listCommittees(...args),
    listFaqs: async (...args) => (await source()).listFaqs(...args),
    listTeam: async (...args) => (await source()).listTeam(...args),
    getBrandGuide: async (...args) => (await source()).getBrandGuide(...args),
    listBrandFiles: async (...args) => (await source()).listBrandFiles(...args),
  };
}

/** The content of the site whose page is being rendered. */
export async function siteContent(): Promise<ContentSource> {
  return contentFor(await currentSiteKey());
}

interface Localizable {
  slug: string;
  slugs: Record<Locale, string>;
}

async function listFor(
  content: ContentSource,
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
    case "pages":
      return content.listCommitteePages(locale);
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
  const docs = await listFor(await siteContent(), collection, locale);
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
export async function loadSiteSettings(
  site: SiteKey,
  locale: Locale,
): Promise<SiteSettings> {
  try {
    return await contentFor(site).getSiteSettings(locale);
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
