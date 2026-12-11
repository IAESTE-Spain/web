/**
 * Resolves a route to the facts every consumer needs about a page: title,
 * description, a short label for social cards, its image, when it changed and
 * where its translations live. Metadata, Open Graph images, markdown and
 * `llms.txt` all read from here, so they never disagree.
 */
import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";
import { locales } from "@iaeste/validators/locale";
import { isCommitteeSite } from "@iaeste/validators/site";

import type { AppPathname } from "@/i18n/routing";
import type {
  BaseDocument,
  CommitteeRef,
  Media,
  StaticPageKey,
} from "@/lib/content";
import type { RouteMatch, RouteParams } from "@/lib/routes";
import { contentFor } from "@/lib/content";
import { localizedPath, staticRoutes } from "@/lib/routes";
import { SITE_NAMES } from "@/lib/site-name";
import { homeSiteOf } from "@/lib/sites/links";
import { isCommitteeOnly, isNationalOnly } from "@/lib/sites/routes";

export type PageKind = "home" | "page" | "experience" | "post" | "event";

export interface ResolvedPage {
  kind: PageKind;
  match: RouteMatch;
  /** The site the page was requested on. */
  site: SiteKey;
  /** That site's name in titles: «IAESTE España» or «IAESTE LC Lleida». */
  siteName: string;
  /**
   * The site where the page's URL is canonical: the requesting site for
   * fixed pages, the owning committee's for its documents while its site is
   * published (`homeSiteOf`).
   */
  home: SiteKey;
  /** Public path in this locale, e.g. `/es/experiencias/ana`. */
  path: string;
  /** Public path per locale, only for locales where the page exists. */
  alternates: Partial<Record<Locale, string>>;
  title: string;
  description: string;
  /** Short label above the title on social cards, e.g. the section name. */
  eyebrow: string;
  image?: Media;
  updatedAt: string;
  publishedAt?: string;
}

/**
 * Descriptions for fixed pages whose content has no lead, so search results
 * and link previews never go without one. The page's SEO fields win.
 */
const FALLBACK_DESCRIPTION: Partial<
  Record<StaticPageKey, Record<Locale, string>>
> = {
  privacy: {
    es: "Cómo trata IAESTE España los datos personales que recoge esta web, con qué fin y cómo ejercer tus derechos.",
    en: "How IAESTE Spain handles the personal data this site collects, what for, and how to exercise your rights.",
    ca: "Com tracta IAESTE Espanya les dades personals que recull aquest web, amb quina finalitat i com exercir els teus drets.",
  },
  cookies: {
    es: "Qué cookies usa la web de IAESTE España, para qué sirven y cómo aceptarlas o rechazarlas.",
    en: "Which cookies the IAESTE Spain website uses, what they are for and how to accept or reject them.",
    ca: "Quines galetes fa servir el web d'IAESTE Espanya, per a què serveixen i com acceptar-les o rebutjar-les.",
  },
  "legal-notice": {
    es: "Quién es el titular de la web de IAESTE España, cómo contactar y cómo se pueden usar sus contenidos.",
    en: "Who owns the IAESTE Spain website, how to contact them and how its contents can be used.",
    ca: "Qui és el titular del web d'IAESTE Espanya, com contactar-hi i com se'n poden fer servir els continguts.",
  },
};

/** Internal route → key of the fixed page that owns its copy. */
const STATIC_KEYS: Partial<Record<AppPathname, StaticPageKey>> = {
  "/about": "about",
  "/students": "students",
  "/companies": "companies",
  "/universities": "universities",
  "/experiences": "experiences",
  "/blog": "blog",
  "/events": "events",
  "/committees": "committees",
  "/get-involved": "get-involved",
  "/contact": "contact",
  "/faq": "faq",
  "/privacy": "privacy",
  "/cookies": "cookies",
  "/legal-notice": "legal-notice",
};

function everyLocale(route: AppPathname, params: RouteParams = {}) {
  return Object.fromEntries(
    locales.map((locale) => [locale, localizedPath(locale, route, params)]),
  ) as Record<Locale, string>;
}

function slugAlternates(
  route: AppPathname,
  slugs: Record<Locale, string>,
): Partial<Record<Locale, string>> {
  return Object.fromEntries(
    locales.map((locale) => [
      locale,
      localizedPath(locale, route, { slug: slugs[locale] }),
    ]),
  );
}

export async function resolvePage(
  match: RouteMatch,
  site: SiteKey,
): Promise<ResolvedPage | null> {
  const content = contentFor(site);
  const { locale, route, params } = match;
  if (isCommitteeOnly(route) && !isCommitteeSite(site)) return null;
  const [committeeSite, liveSites] = await Promise.all([
    content.getCommitteeSite(locale),
    content.listCommitteeSites(),
  ]);
  const siteName = committeeSite?.committee.name ?? SITE_NAMES[locale];
  const base = {
    match,
    site,
    siteName,
    home: site,
    path: localizedPath(locale, route, params),
  };

  if (route === "/") {
    const home = await content.getHomePage(locale);
    return {
      ...base,
      kind: "home",
      alternates: everyLocale(route),
      title: home.seo?.title ?? home.hero.title,
      description: home.seo?.description ?? home.hero.lead ?? "",
      eyebrow: siteName,
      image: home.seo?.image ?? home.hero.image,
      updatedAt: home.updatedAt,
    };
  }

  const staticKey = STATIC_KEYS[route];
  if (staticKey) {
    const page = await content.getStaticPage(staticKey, locale);
    return {
      ...base,
      kind: "page",
      alternates: everyLocale(route),
      title: page.seo?.title ?? page.title,
      description:
        page.seo?.description ??
        (page.lead !== ""
          ? page.lead
          : (FALLBACK_DESCRIPTION[staticKey]?.[locale] ?? "")),
      eyebrow: siteName,
      image: page.seo?.image ?? page.heroImage,
      updatedAt: page.updatedAt,
    };
  }

  const slug = params.slug;
  if (!slug) return null;

  if (route === "/[slug]") {
    const doc = await content.getCommitteePage(locale, slug);
    if (!doc) return null;
    return {
      ...base,
      kind: "page",
      alternates: slugAlternates(route, doc.slugs),
      title: doc.seo?.title ?? doc.title,
      description: doc.seo?.description ?? doc.hero.lead ?? "",
      eyebrow: siteName,
      image: doc.seo?.image ?? doc.hero.image,
      updatedAt: doc.updatedAt,
    };
  }

  if (route === "/experiences/[slug]") {
    const [doc, section] = await Promise.all([
      content.getExperience(locale, slug),
      content.getStaticPage("experiences", locale),
    ]);
    if (!doc) return null;
    return {
      ...base,
      kind: "experience",
      home: homeSiteOf(doc, liveSites),
      alternates: slugAlternates(route, doc.slugs),
      title: doc.seo?.title ?? doc.title,
      description: doc.seo?.description ?? doc.excerpt,
      eyebrow:
        doc.kind === "volunteer"
          ? siteName
          : [section.title, doc.country ?? doc.city]
              .filter(Boolean)
              .join(" · "),
      image: doc.seo?.image ?? doc.photo,
      updatedAt: doc.updatedAt,
      publishedAt: doc.publishedAt,
    };
  }

  if (route === "/blog/[slug]") {
    const [doc, section] = await Promise.all([
      content.getPost(locale, slug),
      content.getStaticPage("blog", locale),
    ]);
    if (!doc) return null;
    return {
      ...base,
      kind: "post",
      home: homeSiteOf(doc, liveSites),
      alternates: slugAlternates(route, doc.slugs),
      title: doc.seo?.title ?? doc.title,
      description: doc.seo?.description ?? doc.excerpt,
      eyebrow: section.title,
      image: doc.seo?.image ?? doc.cover,
      updatedAt: doc.updatedAt,
      publishedAt: doc.publishedAt,
    };
  }

  if (route === "/events/[slug]") {
    const [doc, section] = await Promise.all([
      content.getEvent(locale, slug),
      content.getStaticPage("events", locale),
    ]);
    if (!doc) return null;
    return {
      ...base,
      kind: "event",
      home: homeSiteOf(doc, liveSites),
      alternates: slugAlternates(route, doc.slugs),
      title: doc.seo?.title ?? doc.title,
      description: doc.seo?.description ?? doc.excerpt,
      eyebrow: section.title,
      image: doc.seo?.image ?? doc.cover,
      updatedAt: doc.updatedAt,
    };
  }

  return null;
}

/** What the sitemap and `llms.txt` say about a page. */
export type SiteEntry = Pick<
  ResolvedPage,
  "kind" | "path" | "alternates" | "title" | "description" | "updatedAt"
>;

type ListedDocument = Pick<
  BaseDocument,
  "slug" | "slugs" | "updatedAt" | "seo"
> & {
  title: string;
  excerpt?: string;
  committee?: CommitteeRef;
};

/**
 * The pages a site serves itself in one locale: its fixed pages (a committee
 * site has no national-only ones) and the documents whose home it is.
 * Documents come straight from the collection lists, so the cost does not
 * grow with the number of documents.
 */
export async function siteEntries(
  site: SiteKey,
  locale: Locale,
): Promise<SiteEntry[]> {
  const content = contentFor(site);
  const committee = isCommitteeSite(site);
  const [fixed, experiences, posts, events, pages, liveSites] =
    await Promise.all([
      Promise.all(
        staticRoutes
          .filter((route) => !committee || !isNationalOnly(route))
          .map((route) => resolvePage({ locale, route, params: {} }, site)),
      ),
      content.listExperiences(locale),
      content.listPosts(locale),
      content.listEvents(locale),
      content.listCommitteePages(locale),
      content.listCommitteeSites(),
    ]);

  const own = (doc: { committee?: CommitteeRef }) =>
    homeSiteOf(doc, liveSites) === site;
  const entries = (
    kind: PageKind,
    route: AppPathname,
    docs: ListedDocument[],
  ): SiteEntry[] =>
    docs.map((doc) => ({
      kind,
      path: localizedPath(locale, route, { slug: doc.slug }),
      alternates: slugAlternates(route, doc.slugs),
      title: doc.seo?.title ?? doc.title,
      description: doc.seo?.description ?? doc.excerpt ?? "",
      updatedAt: doc.updatedAt,
    }));

  // Committee pages are listed only on their own site: no home to check.
  return [
    ...fixed.filter((page) => page !== null),
    ...entries("page", "/[slug]", pages),
    ...entries("experience", "/experiences/[slug]", experiences.filter(own)),
    ...entries("post", "/blog/[slug]", posts.filter(own)),
    ...entries("event", "/events/[slug]", events.filter(own)),
  ];
}
