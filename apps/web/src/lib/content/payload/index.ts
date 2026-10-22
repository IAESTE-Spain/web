import "server-only";

import { env } from "@iaeste/env/web";
import { defaultLocale } from "@iaeste/validators/locale";

import type {
  CommitteePageLink,
  CommitteeSite,
  ContentSource,
  EventItem,
  Experience,
  FaqCategory,
  ListOptions,
  Locale,
  Post,
  SiteScope,
  SiteSettings,
} from "../types";
import type { WireBrandFile } from "./brand";
import type { Query } from "./client";
import type { MapContext } from "./shared";
import type { ScopedCollection } from "./sites";
import type {
  WireCommittee,
  WireCommitteePage,
  WireCommitteeSite,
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
import { committeeHome, committeeStaticPage } from "../committee";
import { brandFilesFor, brandGuideFor } from "../fixtures/brand";
import { isListingPage, listingPage } from "../listing-pages";
import { sortEvents } from "../sort";
import { collectionTag, documentTag, globalTag, slugTag } from "../tags";
import { fillBlanks, mapBrandFile, mapBrandGuide } from "./brand";
import { cmsGet, CmsUnavailableError, draftGet, previewTarget } from "./client";
import {
  EVENT_LIST_FIELDS,
  mapCommittee,
  mapEvent,
  mapExperience,
  mapFaq,
  mapPost,
  mapTeamMember,
  POST_LIST_FIELDS,
} from "./collections";
import { mapHome, mapSettings, mapStaticPage, PAGE_GLOBALS } from "./globals";
import { mapCommitteePage, mapPageSummary } from "./sections";
import { str } from "./shared";
import { committeeSettings, mapCommitteeSite, scopeQuery } from "./sites";

/** Upper bound for "all documents" reads (indexes, sitemaps). */
const ALL = 1000;

/** The wire shape of each collection with detail pages. */
interface DetailWire {
  posts: WirePost;
  experiences: WireExperience;
  events: WireEvent;
  "committee-pages": WireCommitteePage;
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
  scope: Query,
): Promise<string | null> {
  const result = await cmsGet<WireList<{ id: number | string }>>(
    `/api/${collection}`,
    {
      locale,
      depth: 0,
      limit: 1,
      "where[slug][equals]": slug,
      ...scope,
      ...select(["slug"]),
    },
    [slugTag(collection, locale, slug), collectionTag(collection)],
  );
  const doc = result?.docs[0];
  return doc ? String(doc.id) : null;
}

/**
 * A detail document of the site in `scope`. In Draft Mode the previewed
 * document comes from the draft endpoint when its slug matches. Otherwise
 * the slug is looked up in the page's locale, then in Spanish (an
 * untranslated document keeps its Spanish slug), and the document is read
 * by id in the page's locale.
 */
async function readDetail<C extends DetailCollection, R>(
  collection: C,
  locale: Locale,
  slug: string,
  map: Mapper<C, R>,
  scope: Query,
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
    if (draft && (str(draft.slug) ?? String(draft.id)) === slug) {
      return map(draft, undefined, ctx);
    }
  }

  const lookups = [...new Set<Locale>([locale, defaultLocale])];
  let id: string | null = null;
  for (const lookup of lookups) {
    id = await idForSlug(collection, lookup, slug, scope);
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

async function nationalSettings(locale: Locale): Promise<SiteSettings> {
  const [settings, contact] = await Promise.all([
    cmsGet<WireSiteSettings>("/api/globals/site-settings", localized(locale), [
      globalTag("site-settings"),
    ]),
    cmsGet<WireContact>("/api/globals/contact", localized(locale), [
      globalTag("contact"),
    ]),
  ]);
  return mapSettings(settings ?? {}, contact, context(locale));
}

const SITES = "committee-sites";
const PAGES = "committee-pages";

/** A committee's published pages, by id: what its menu and links may reach. */
async function publishedPages(
  committee: string,
  locale: Locale,
): Promise<Map<string, CommitteePageLink>> {
  const docs = await list<WireCommitteePage>(PAGES, locale, {
    depth: 0,
    "where[committee.slug][equals]": committee,
    ...select(["title", "slug"]),
  });
  return new Map(
    docs.flatMap((doc) => {
      const title = doc.title?.trim();
      const slug = doc.slug?.trim();
      return title && slug ? [[String(doc.id), { title, slug }] as const] : [];
    }),
  );
}

/**
 * A committee's published site; in Draft Mode, the draft being previewed
 * when it is this committee's, so a site can be checked before it goes live.
 * Depth 2 brings the committee's logo with the committee.
 */
async function readCommitteeSite(
  slug: string,
  locale: Locale,
): Promise<CommitteeSite | null> {
  const ctx = { ...context(locale), pages: await publishedPages(slug, locale) };
  const target = await previewTarget();
  if (target?.collection === SITES && target.id) {
    const draft = await draftGet<WireCommitteeSite>({
      collection: SITES,
      id: target.id,
      locale,
      depth: 2,
    });
    const site = draft ? mapCommitteeSite(draft, ctx) : null;
    if (site?.committee.slug === slug) return site;
  }
  const result = await cmsGet<WireList<WireCommitteeSite>>(
    `/api/${SITES}`,
    {
      ...localized(locale, 2),
      limit: 1,
      "where[committee.slug][equals]": slug,
    },
    [collectionTag(SITES), collectionTag("committees")],
  );
  const doc = result?.docs[0];
  return doc ? mapCommitteeSite(doc, ctx) : null;
}

/** Content from Payload's REST API on `CMS_INTERNAL_URL`, for one site. */
export function payloadSource(scope: SiteScope): ContentSource {
  const where = (collection: ScopedCollection) => scopeQuery(scope, collection);

  // Committee pages exist only on their committee's site. The check on the
  // committee also covers a draft, which the preview reads by id.
  async function committeePage(locale: Locale, slug: string) {
    if (scope.kind !== "committee") return null;
    const committee = scope.slug;
    const pages = await publishedPages(committee, locale);
    return readDetail(
      PAGES,
      locale,
      slug,
      (wire, slugs, ctx) =>
        mapCommitteePage(wire, slugs, { ...ctx, pages }, committee),
      { "where[committee.slug][equals]": committee },
    );
  }

  async function committeePages(locale: Locale) {
    if (scope.kind !== "committee") return [];
    return listWithSlugs(
      PAGES,
      locale,
      {
        depth: 0,
        sort: "title",
        "where[committee.slug][equals]": scope.slug,
        ...select(["title", "slug", "updatedAt"]),
      },
      mapPageSummary,
    );
  }

  async function committeeSite(locale: Locale): Promise<CommitteeSite> {
    const site =
      scope.kind === "committee"
        ? await readCommitteeSite(scope.slug, locale)
        : null;
    if (!site) throw new CmsUnavailableError("Committee site not found");
    return site;
  }

  return {
    getCommitteeSite: (locale) =>
      scope.kind === "committee"
        ? readCommitteeSite(scope.slug, locale)
        : Promise.resolve(null),

    async listCommitteeSites() {
      const result = await cmsGet<WireList<WireCommitteeSite>>(
        `/api/${SITES}`,
        { depth: 1, limit: ALL, ...select(["committee"]) },
        [collectionTag(SITES), collectionTag("committees")],
      );
      return (result?.docs ?? []).flatMap((doc) =>
        typeof doc.committee === "object" && doc.committee?.slug
          ? [doc.committee.slug]
          : [],
      );
    },

    getCommitteePage: committeePage,
    listCommitteePages: committeePages,

    async getSiteSettings(locale) {
      const national = await nationalSettings(locale);
      if (scope.kind === "national") return national;
      const site = await readCommitteeSite(scope.slug, locale);
      return site ? committeeSettings(national, site) : national;
    },

    async getHomePage(locale) {
      if (scope.kind === "committee") {
        return committeeHome(await committeeSite(locale));
      }
      return mapHome(
        await readGlobal<WireHome>("home", locale),
        context(locale),
      );
    },

    async getStaticPage(key, locale) {
      if (isListingPage(key)) {
        const site =
          scope.kind === "committee"
            ? await readCommitteeSite(scope.slug, locale)
            : null;
        return listingPage(key, locale, site?.committee);
      }
      if (scope.kind === "committee") {
        if (key === "about" || key === "get-involved") {
          return committeeStaticPage(await committeeSite(locale), key);
        }
      }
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
          ...where("experiences"),
        },
        mapExperience,
      );
    },
    getExperience: (locale, slug) =>
      readDetail(
        "experiences",
        locale,
        slug,
        mapExperience,
        where("experiences"),
      ),

    listPosts(locale, options?: ListOptions): Promise<Post[]> {
      return listWithSlugs(
        "posts",
        locale,
        {
          sort: "-publishedAt",
          limit: options?.limit ?? ALL,
          ...where("posts"),
          ...select(POST_LIST_FIELDS),
        },
        mapPost,
      );
    },
    getPost: (locale, slug) =>
      readDetail("posts", locale, slug, mapPost, where("posts")),

    async listEvents(locale, options?: ListOptions): Promise<EventItem[]> {
      // Upcoming-first ordering depends on the current time, so it happens
      // here rather than in a cached query.
      const events = await listWithSlugs(
        "events",
        locale,
        {
          sort: "-startsAt",
          ...where("events"),
          ...select(EVENT_LIST_FIELDS),
        },
        mapEvent,
      );
      const sorted = sortEvents(events);
      return options?.limit === undefined
        ? sorted
        : sorted.slice(0, options.limit);
    },
    getEvent: (locale, slug) =>
      readDetail("events", locale, slug, mapEvent, where("events")),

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
      const docs = await list<WireTeamMember>("team", locale, {
        sort: "_order",
        ...where("team"),
      });
      const ctx = context(locale);
      return docs.flatMap((doc) => mapTeamMember(doc, ctx) ?? []);
    },

    // Until an editor first saves the guide or uploads a file, the site
    // shows the starting copy and the files bundled in `public/brand/files`,
    // so a CMS that was never seeded doesn't serve an empty guide.
    getBrandGuide: async (locale) => {
      const guide = mapBrandGuide(await readGlobal("brand", locale));
      const seed = brandGuideFor(locale);
      return guide.hero.heading ? fillBlanks(guide, seed) : seed;
    },

    listBrandFiles: async (locale) => {
      const files = (
        await list<WireBrandFile>("brand-files", locale, { sort: "_order" })
      ).flatMap((doc) => mapBrandFile(doc, env.CMS_PUBLIC_URL) ?? []);
      return files.length > 0 ? files : brandFilesFor(locale);
    },
  };
}
