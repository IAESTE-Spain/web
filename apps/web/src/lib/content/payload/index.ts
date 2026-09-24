import "server-only";

import { env } from "@iaeste/env/web";
import { defaultLocale } from "@iaeste/validators/locale";

import type {
  ContentSource,
  EventItem,
  Experience,
  FaqCategory,
  ListOptions,
  Locale,
  Post,
} from "../types";
import type { Query } from "./client";
import type { MapContext } from "./shared";
import type {
  WireCommittee,
  WireContact,
  WireEvent,
  WireExperience,
  WireFaq,
  WireHome,
  WireList,
  WirePost,
  WireSiteSettings,
  WireSlugs,
  WireTeamMember,
} from "./wire";
import { isListingPage, listingPage } from "../listing-pages";
import { sortEvents } from "../sort";
import { collectionTag, documentTag, globalTag, slugTag } from "../tags";
import { cmsGet, CmsUnavailableError, draftGet, previewTarget } from "./client";
import {
  mapCommittee,
  mapEvent,
  mapExperience,
  mapFaq,
  mapPost,
  mapTeamMember,
} from "./collections";
import { mapHome, mapSettings, mapStaticPage, PAGE_GLOBALS } from "./globals";

/** Upper bound for "all documents" reads (indexes, sitemaps). */
const ALL = 200;

/** The wire shape of each collection with detail pages. */
interface DetailWire {
  posts: WirePost;
  experiences: WireExperience;
  events: WireEvent;
}

type DetailCollection = keyof DetailWire;

type Mapper<C extends DetailCollection, R> = (
  wire: DetailWire[C],
  slugs: WireSlugs | undefined,
  ctx: MapContext,
) => R;

const context = (locale: Locale): MapContext => ({
  locale,
  mediaOrigin: env.CMS_PUBLIC_URL,
});

/** Locale parameters for every read: Spanish fills untranslated fields. */
const localized = (locale: Locale, depth = 1): Query => ({
  locale,
  "fallback-locale": defaultLocale,
  depth,
});

/** `select[a]=true&select[b]=true` */
const select = (fields: string[]): Query =>
  Object.fromEntries(fields.map((field) => [`select[${field}]`, true]));

/**
 * A page global: the draft when it is the one being previewed, the
 * published version otherwise.
 */
async function readGlobal<T>(slug: string, locale: Locale): Promise<T> {
  const target = await previewTarget();
  if (target?.global === slug) {
    const draft = await draftGet<T>({ global: slug, locale, depth: 1 });
    if (draft) return draft;
  }
  const doc = await cmsGet<T>(`/api/globals/${slug}`, localized(locale), [
    globalTag(slug),
  ]);
  if (!doc) throw new CmsUnavailableError(`Global not found: ${slug}`);
  return doc;
}

async function list<T>(
  collection: string,
  locale: Locale,
  query: Query,
): Promise<T[]> {
  const result = await cmsGet<WireList<T>>(
    `/api/${collection}`,
    { ...localized(locale), limit: ALL, ...query },
    [collectionTag(collection)],
  );
  return result?.docs ?? [];
}

/** Slugs in every locale for the given documents, keyed by id. */
async function slugsFor(
  collection: DetailCollection,
  ids: (number | string)[],
): Promise<Map<string, WireSlugs>> {
  if (ids.length === 0) return new Map();
  const result = await cmsGet<WireList<WireSlugs>>(
    `/api/${collection}`,
    {
      locale: "all",
      depth: 0,
      limit: ids.length,
      "where[id][in]": ids.join(","),
      ...select(["slug"]),
    },
    [collectionTag(collection)],
  );
  return new Map((result?.docs ?? []).map((doc) => [String(doc.id), doc]));
}

/** A list of documents with their slugs in every locale. */
async function listWithSlugs<C extends DetailCollection, R>(
  collection: C,
  locale: Locale,
  query: Query,
  map: Mapper<C, R>,
): Promise<R[]> {
  const docs = await list<DetailWire[C]>(collection, locale, query);
  const slugs = await slugsFor(
    collection,
    docs.map((doc) => doc.id),
  );
  const ctx = context(locale);
  return docs.map((doc) => map(doc, slugs.get(String(doc.id)), ctx));
}

/** The id of the published document with `slug` in `locale`, if any. */
async function idForSlug(
  collection: DetailCollection,
  locale: Locale,
  slug: string,
): Promise<string | null> {
  const result = await cmsGet<WireList<{ id: number | string }>>(
    `/api/${collection}`,
    {
      locale,
      depth: 0,
      limit: 1,
      "where[slug][equals]": slug,
      ...select(["slug"]),
    },
    [slugTag(collection, locale, slug), collectionTag(collection)],
  );
  const doc = result?.docs[0];
  return doc ? String(doc.id) : null;
}

/**
 * A detail document. In Draft Mode the previewed document comes from the
 * draft endpoint when its slug matches. Otherwise the slug is looked up in
 * the page's locale, then in Spanish (an untranslated document keeps its
 * Spanish slug), and the document is read by id in the page's locale.
 */
async function readDetail<C extends DetailCollection, R>(
  collection: C,
  locale: Locale,
  slug: string,
  map: Mapper<C, R>,
): Promise<R | null> {
  const ctx = context(locale);
  const target = await previewTarget();
  if (target?.collection === collection && target.id) {
    const draft = await draftGet<DetailWire[C]>({
      collection,
      id: target.id,
      locale,
      depth: 1,
    });
    if (draft && (draft.slug ?? String(draft.id)) === slug) {
      return map(draft, undefined, ctx);
    }
  }

  const lookups = [...new Set<Locale>([locale, defaultLocale])];
  let id: string | null = null;
  for (const lookup of lookups) {
    id = await idForSlug(collection, lookup, slug);
    if (id) break;
  }
  if (!id) return null;

  const tags = [collectionTag(collection), documentTag(collection, id)];
  const [doc, slugs] = await Promise.all([
    cmsGet<DetailWire[C]>(`/api/${collection}/${id}`, localized(locale), tags),
    cmsGet<WireSlugs>(
      `/api/${collection}/${id}`,
      { locale: "all", depth: 0, ...select(["slug"]) },
      tags,
    ),
  ]);
  return doc ? map(doc, slugs ?? undefined, ctx) : null;
}

const POST_LIST_FIELDS = [
  "title",
  "slug",
  "excerpt",
  "cover",
  "publishedAt",
  "tags",
  "author",
  "seo",
  "updatedAt",
  "createdAt",
];

const EVENT_LIST_FIELDS = [
  "title",
  "slug",
  "startsAt",
  "endsAt",
  "excerpt",
  "location",
  "registrationUrl",
  "cover",
  "seo",
  "updatedAt",
];

/** Content from Payload's REST API on `CMS_INTERNAL_URL`. */
export const payloadSource: ContentSource = {
  async getSiteSettings(locale) {
    const [settings, contact] = await Promise.all([
      cmsGet<WireSiteSettings>(
        "/api/globals/site-settings",
        localized(locale),
        [globalTag("site-settings")],
      ),
      cmsGet<WireContact>("/api/globals/contact", localized(locale), [
        globalTag("contact"),
      ]),
    ]);
    return mapSettings(settings ?? {}, contact, context(locale));
  },

  async getHomePage(locale) {
    return mapHome(await readGlobal<WireHome>("home", locale), context(locale));
  },

  async getStaticPage(key, locale) {
    if (isListingPage(key)) return listingPage(key, locale);
    const wire = await readGlobal<object>(PAGE_GLOBALS[key], locale);
    return mapStaticPage(key, wire, context(locale));
  },

  listExperiences(locale, options?: ListOptions): Promise<Experience[]> {
    return listWithSlugs(
      "experiences",
      locale,
      {
        sort: "-publishedAt",
        limit: options?.limit ?? ALL,
        ...(options?.featured ? { "where[featured][equals]": true } : {}),
      },
      mapExperience,
    );
  },
  getExperience: (locale, slug) =>
    readDetail("experiences", locale, slug, mapExperience),

  listPosts(locale, options?: ListOptions): Promise<Post[]> {
    return listWithSlugs(
      "posts",
      locale,
      {
        sort: "-publishedAt",
        limit: options?.limit ?? ALL,
        ...select(POST_LIST_FIELDS),
      },
      mapPost,
    );
  },
  getPost: (locale, slug) => readDetail("posts", locale, slug, mapPost),

  async listEvents(locale, options?: ListOptions): Promise<EventItem[]> {
    // Upcoming-first ordering depends on the current time, so it happens
    // here rather than in a cached query.
    const events = await listWithSlugs(
      "events",
      locale,
      { sort: "-startsAt", ...select(EVENT_LIST_FIELDS) },
      mapEvent,
    );
    const sorted = sortEvents(events);
    return options?.limit === undefined
      ? sorted
      : sorted.slice(0, options.limit);
  },
  getEvent: (locale, slug) => readDetail("events", locale, slug, mapEvent),

  async listCommittees(locale) {
    const docs = await list<WireCommittee>("committees", locale, {
      depth: 0,
      sort: "city",
      "where[active][equals]": true,
    });
    const ctx = context(locale);
    return docs.flatMap((doc) => {
      const committee = mapCommittee(doc, ctx);
      return committee?.active ? [committee] : [];
    });
  },

  async listFaqs(locale, category?: FaqCategory) {
    const docs = await list<WireFaq>("faq", locale, {
      sort: "_order",
      ...(category ? { "where[category][equals]": category } : {}),
    });
    const ctx = context(locale);
    return docs.flatMap((doc) => mapFaq(doc, ctx) ?? []);
  },

  async listTeam(locale) {
    const docs = await list<WireTeamMember>("team", locale, { sort: "_order" });
    const ctx = context(locale);
    return docs.flatMap((doc) => mapTeamMember(doc, ctx) ?? []);
  },
};
