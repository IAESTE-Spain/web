/**
 * The shape of everything the site reads from the CMS.
 *
 * Pages and components depend on these types and on `ContentSource`, never on
 * where the data comes from. Today the source is a local fixture; the Payload
 * REST implementation replaces it without touching a page.
 */
import type { Locale } from "@iaeste/validators/locale";

export type { Locale };

/** A slug per locale. Slugs are localised in the CMS. */
export type LocalizedSlugs = Record<Locale, string>;

/** An uploaded image. `url` is absolute or root-relative. */
export interface Media {
  url: string;
  alt: string;
  width: number;
  height: number;
  /** Photographer or source, shown as a caption where the layout allows. */
  credit?: string;
}

/**
 * Rich text in a small, portable block format. The Payload implementation
 * maps Lexical nodes onto these blocks, so the HTML renderer and the markdown
 * renderer only ever see this shape.
 */
export type Inline =
  | { type: "text"; text: string; bold?: boolean; italic?: boolean }
  | { type: "link"; text: string; href: string };

export type Block =
  | { type: "paragraph"; children: Inline[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; ordered?: boolean; items: Inline[][] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; image: Media; caption?: string };

export type RichText = Block[];

/** Per-document SEO overrides. Every field is optional. */
export interface SeoFields {
  title?: string;
  description?: string;
  image?: Media;
}

/** A link rendered as a call to action. `href` is an internal route or URL. */
export interface CallToAction {
  label: string;
  href: string;
}

/** A figure with its scope and source, so every claim can be checked. */
export interface SourcedFact {
  value: string;
  label: string;
  scope: "worldwide" | "spain";
  source: { name: string; url: string; checkedAt: string };
}

export interface BaseDocument {
  id: string;
  slug: string;
  /** Slugs in every locale, for hreflang and the language switcher. */
  slugs: LocalizedSlugs;
  updatedAt: string;
  seo?: SeoFields;
}

export interface Experience extends BaseDocument {
  title: string;
  person: string;
  /** What the person did, e.g. "Internship in chemical engineering". */
  role: string;
  photo?: Media;
  /** Where the experience happened. Absent for volunteering at home. */
  country?: string;
  city?: string;
  hostOrganisation?: string;
  degree?: string;
  homeUniversity?: string;
  committeeSlug?: string;
  startDate?: string;
  endDate?: string;
  quote: string;
  excerpt: string;
  body: RichText;
  publishedAt: string;
  /** Where the story was first published, when it came from elsewhere. */
  source?: { name: string; url: string };
}

export interface Post extends BaseDocument {
  title: string;
  excerpt: string;
  cover?: Media;
  body: RichText;
  tags: string[];
  author?: string;
  publishedAt: string;
}

export interface EventItem extends BaseDocument {
  title: string;
  excerpt: string;
  startsAt: string;
  endsAt?: string;
  place: string;
  city?: string;
  online?: boolean;
  registrationUrl?: string;
  cover?: Media;
  body: RichText;
}

export interface Committee {
  id: string;
  slug: string;
  name: string;
  city: string;
  region: string;
  universities: string[];
  lat: number;
  lng: number;
  email?: string;
  website?: string;
  instagram?: string;
  active: boolean;
}

export type FaqCategory = "students" | "companies" | "universities";

export interface FaqItem {
  id: string;
  question: string;
  answer: RichText;
  category: FaqCategory;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo?: Media;
}

/** A section of a fixed page: a heading, body text and an optional image. */
export interface PageSection {
  id: string;
  heading: string;
  body: RichText;
  image?: Media;
}

/** Fixed pages whose copy lives in CMS globals. */
export type StaticPageKey =
  | "about"
  | "students"
  | "companies"
  | "universities"
  | "experiences"
  | "blog"
  | "events"
  | "committees"
  | "get-involved"
  | "contact"
  | "faq"
  | "privacy";

export interface StaticPage {
  key: StaticPageKey;
  title: string;
  /** One or two sentences under the title. */
  lead: string;
  heroImage?: Media;
  sections: PageSection[];
  cta?: CallToAction;
  seo?: SeoFields;
  updatedAt: string;
}

export interface Audience {
  key: "students" | "companies" | "universities" | "get-involved";
  title: string;
  summary: string;
  href: CallToAction["href"];
  cta: string;
}

export interface HomePage {
  hero: {
    title: string;
    lead: string;
    image?: Media;
    primary: CallToAction;
    secondary: CallToAction;
  };
  facts: SourcedFact[];
  audiences: Audience[];
  exchange: {
    title: string;
    lead: string;
    steps: { title: string; body: string }[];
  };
  network: {
    title: string;
    lead: string;
    cta: CallToAction;
  };
  experiences: { title: string; lead: string };
  cta: {
    title: string;
    lead: string;
    image?: Media;
    primary: CallToAction;
    secondary: CallToAction;
  };
  seo?: SeoFields;
  updatedAt: string;
}

export interface SocialLink {
  network: "instagram" | "linkedin" | "facebook" | "x" | "tiktok" | "youtube";
  url: string;
  handle: string;
}

export interface SiteSettings {
  name: string;
  description: string;
  email: string;
  companiesEmail: string;
  address: {
    lines: string[];
    postalCode: string;
    city: string;
    country: string;
  };
  socials: SocialLink[];
}

export interface ListOptions {
  limit?: number;
}

/** Everything the site can ask the content backend for. */
export interface ContentSource {
  getSiteSettings: (locale: Locale) => Promise<SiteSettings>;
  getHomePage: (locale: Locale) => Promise<HomePage>;
  getStaticPage: (key: StaticPageKey, locale: Locale) => Promise<StaticPage>;

  listExperiences: (
    locale: Locale,
    options?: ListOptions,
  ) => Promise<Experience[]>;
  getExperience: (locale: Locale, slug: string) => Promise<Experience | null>;

  listPosts: (locale: Locale, options?: ListOptions) => Promise<Post[]>;
  getPost: (locale: Locale, slug: string) => Promise<Post | null>;

  /** Upcoming events first, soonest first; past events after, newest first. */
  listEvents: (locale: Locale, options?: ListOptions) => Promise<EventItem[]>;
  getEvent: (locale: Locale, slug: string) => Promise<EventItem | null>;

  listCommittees: (locale: Locale) => Promise<Committee[]>;
  listFaqs: (locale: Locale, category?: FaqCategory) => Promise<FaqItem[]>;
  listTeam: (locale: Locale) => Promise<TeamMember[]>;
}

/** Collections with a detail page, keyed by their route segment. */
export type DetailCollection = "experiences" | "blog" | "events";
