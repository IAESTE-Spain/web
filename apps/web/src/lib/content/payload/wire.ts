/**
 * The parts of Payload's REST responses the site reads. Written by hand
 * from `apps/cms/src/payload-types.ts` rather than imported, so the site
 * depends on the documented contract (`apps/cms/AGENTS.md`), not on the CMS
 * package. Every field is optional or nullable: an editor can leave slots
 * empty, and a relation is an id when it is not populated.
 */

export type Maybe<T> = T | null | undefined;

/** A relation: the populated document, or its id at depth 0. */
export type Relation<T> = T | number | string;

export interface WireMediaSize {
  url?: Maybe<string>;
  width?: Maybe<number>;
  height?: Maybe<number>;
}

export interface WireMedia {
  id: number | string;
  alt?: Maybe<string>;
  caption?: Maybe<string>;
  credit?: Maybe<string>;
  url?: Maybe<string>;
  width?: Maybe<number>;
  height?: Maybe<number>;
  /** Percent from the left and from the top. */
  focalX?: Maybe<number>;
  focalY?: Maybe<number>;
  sizes?: Maybe<Partial<Record<string, Maybe<WireMediaSize>>>>;
}

/** A serialised Lexical node. Only the fields the site reads are typed. */
export interface LexicalNode {
  type: string;
  children?: LexicalNode[];
  text?: string;
  /** Bitmask on text nodes: 1 bold, 2 italic. */
  format?: number | string;
  tag?: string;
  listType?: string;
  fields?: Maybe<{ url?: Maybe<string>; newTab?: Maybe<boolean> }>;
  relationTo?: string;
  value?: unknown;
}

export interface WireRichText {
  root?: Maybe<{ children?: Maybe<LexicalNode[]> }>;
}

export type PageKey =
  | "home"
  | "about"
  | "students"
  | "companies"
  | "universities"
  | "join"
  | "cocon"
  | "contact"
  | "experiences"
  | "posts"
  | "events"
  | "committees"
  | "faq"
  | "interest-form"
  | "legal";

export interface WireLink {
  label?: Maybe<string>;
  /** `committeePage` only in committee sections. */
  type?: Maybe<"internal" | "external" | "committeePage">;
  /** A `PageKey`; unknown values from newer CMS versions are ignored. */
  page?: Maybe<string>;
  url?: Maybe<string>;
  committeePage?: Maybe<Relation<WireCommitteePageRef>>;
}

export interface WireSeo {
  title?: Maybe<string>;
  description?: Maybe<string>;
  image?: Maybe<Relation<WireMedia>>;
}

export interface WireHero {
  eyebrow?: Maybe<string>;
  heading?: Maybe<string>;
  subheading?: Maybe<string>;
  image?: Maybe<Relation<WireMedia>>;
  primaryCta?: Maybe<WireLink>;
  secondaryCta?: Maybe<WireLink>;
}

export interface WireSection {
  heading?: Maybe<string>;
  intro?: Maybe<string>;
}

export interface WireItem {
  id?: Maybe<string>;
  title?: Maybe<string>;
  description?: Maybe<string>;
}

export interface WireStat {
  id?: Maybe<string>;
  value?: Maybe<string>;
  label?: Maybe<string>;
}

export interface WireCta {
  heading?: Maybe<string>;
  body?: Maybe<string>;
  button?: Maybe<WireLink>;
  image?: Maybe<Relation<WireMedia>>;
}

export interface WireAudienceCard {
  title?: Maybe<string>;
  body?: Maybe<string>;
  linkLabel?: Maybe<string>;
  image?: Maybe<Relation<WireMedia>>;
}

export interface WireGlobalBase {
  hero?: Maybe<WireHero>;
  seo?: Maybe<WireSeo>;
  updatedAt?: Maybe<string>;
  createdAt?: Maybe<string>;
}

export interface WireHome extends WireGlobalBase {
  audiences?: Maybe<
    WireSection & {
      students?: Maybe<WireAudienceCard>;
      companies?: Maybe<WireAudienceCard>;
      universities?: Maybe<WireAudienceCard>;
    }
  >;
  about?: Maybe<WireSection & { linkLabel?: Maybe<string> }>;
  stats?: Maybe<WireStat[]>;
  experiences?: Maybe<WireSection>;
  events?: Maybe<WireSection>;
  network?: Maybe<WireSection>;
  cta?: Maybe<WireCta>;
}

export interface WireAbout extends WireGlobalBase {
  whoWeAre?: Maybe<{
    heading?: Maybe<string>;
    body?: Maybe<WireRichText>;
    image?: Maybe<Relation<WireMedia>>;
  }>;
  milestones?: Maybe<
    {
      id?: Maybe<string>;
      year?: Maybe<number>;
      title?: Maybe<string>;
      description?: Maybe<string>;
    }[]
  >;
  stats?: Maybe<WireStat[]>;
  mission?: Maybe<{ heading?: Maybe<string>; body?: Maybe<string> }>;
  vision?: Maybe<{ heading?: Maybe<string>; body?: Maybe<string> }>;
  values?: Maybe<WireSection & { items?: Maybe<WireItem[]> }>;
  team?: Maybe<WireSection>;
}

export interface WireAudiencePage extends WireGlobalBase {
  benefits?: Maybe<WireSection & { items?: Maybe<WireItem[]> }>;
  process?: Maybe<WireSection & { steps?: Maybe<WireItem[]> }>;
  details?: Maybe<{ heading?: Maybe<string>; body?: Maybe<WireRichText> }>;
  sponsorship?: Maybe<WireSection & { logos?: Maybe<Relation<WireMedia>[]> }>;
  stats?: Maybe<WireStat[]>;
  faq?: Maybe<WireSection>;
  cta?: Maybe<WireCta>;
}

export interface WireJoin extends WireGlobalBase {
  volunteer?: Maybe<WireSection & { items?: Maybe<WireItem[]> }>;
  startCommittee?: Maybe<WireSection & { steps?: Maybe<WireItem[]> }>;
  network?: Maybe<WireSection>;
  cta?: Maybe<WireCta>;
}

export type WireCardSection = WireSection & { items?: Maybe<WireItem[]> };

export interface WireSession {
  label?: Maybe<string>;
  time?: Maybe<string>;
  workshops?: Maybe<
    {
      title?: Maybe<string>;
      slug?: Maybe<string>;
      leaders?: Maybe<string>;
      level?: Maybe<string>;
      description?: Maybe<string>;
      image?: Maybe<Relation<WireMedia>>;
    }[]
  >;
}

export interface WireJourney {
  code?: Maybe<string>;
  name?: Maybe<string>;
  note?: Maybe<string>;
  duration?: Maybe<string>;
  price?: Maybe<string>;
  steps?: Maybe<string>;
}

export interface WirePlace {
  name?: Maybe<string>;
  kind?: Maybe<string>;
  detail?: Maybe<string>;
  mapUrl?: Maybe<string>;
  routes?: Maybe<{ to?: Maybe<string>; lines?: Maybe<string> }[]>;
}

export interface WireScheduleSlot {
  time?: Maybe<string>;
  title?: Maybe<string>;
}

export interface WireScheduleDay {
  day?: Maybe<string>;
  slots?: Maybe<WireScheduleSlot[]>;
}

export type WireScheduleSection = WireSection & {
  days?: Maybe<WireScheduleDay[]>;
};

export interface WirePerson {
  name?: Maybe<string>;
  role?: Maybe<string>;
  phone?: Maybe<string>;
  email?: Maybe<string>;
  photo?: Maybe<Relation<WireMedia>>;
}

export type WireContactCard = WirePerson & WireItem;

export type WirePeopleSection = WireSection & {
  members?: Maybe<WirePerson[]>;
};

export interface WireCoCon extends WireGlobalBase {
  notice?: Maybe<string>;
  dateline?: Maybe<string>;
  information?: Maybe<WireCardSection & { places?: Maybe<WirePlace[]> }>;
  arrival?: Maybe<WireCardSection & { journeys?: Maybe<WireJourney[]> }>;
  programme?: Maybe<WireScheduleSection>;
  workshops?: Maybe<
    WireCardSection & {
      pageImage?: Maybe<Relation<WireMedia>>;
      sessions?: Maybe<WireSession[]>;
    }
  >;
  team?: Maybe<WirePeopleSection>;
  fees?: Maybe<
    WireCardSection & {
      amount?: Maybe<string>;
      included?: Maybe<string>;
      excluded?: Maybe<string>;
    }
  >;
  policies?: Maybe<
    WireCardSection & {
      pageImage?: Maybe<Relation<WireMedia>>;
      contact?: Maybe<WireContactCard>;
    }
  >;
}

export interface WireContact extends WireGlobalBase {
  channels?: Maybe<
    {
      label?: Maybe<string>;
      email?: Maybe<string>;
      description?: Maybe<string>;
    }[]
  >;
  form?: Maybe<WireSection>;
  office?: Maybe<{
    name?: Maybe<string>;
    address?: Maybe<string>;
    latitude?: Maybe<number>;
    longitude?: Maybe<number>;
  }>;
}

export interface WireLegalText {
  title?: Maybe<string>;
  updatedOn?: Maybe<string>;
  body?: Maybe<WireRichText>;
}

export interface WireLegal extends WireGlobalBase {
  privacy?: Maybe<WireLegalText>;
  cookies?: Maybe<WireLegalText>;
  legalNotice?: Maybe<WireLegalText>;
}

export interface WireSiteSettings {
  emails?: Maybe<{
    general?: Maybe<string>;
    companies?: Maybe<string>;
    students?: Maybe<string>;
    universities?: Maybe<string>;
  }>;
  socials?: Maybe<{ platform?: Maybe<string>; url?: Maybe<string> }[]>;
  applicationUrl?: Maybe<string>;
  footer?: Maybe<{ about?: Maybe<string>; legalName?: Maybe<string> }>;
  cookieBanner?: Maybe<{ title?: Maybe<string>; text?: Maybe<string> }>;
  seo?: Maybe<{
    description?: Maybe<string>;
    image?: Maybe<Relation<WireMedia>>;
  }>;
}

interface WireDocument {
  id: number | string;
  slug?: Maybe<string>;
  publishedAt?: Maybe<string>;
  updatedAt?: Maybe<string>;
  createdAt?: Maybe<string>;
  seo?: Maybe<WireSeo>;
}

export interface WireTag {
  id: number | string;
  name?: Maybe<string>;
}

export interface WirePost extends WireDocument {
  title?: Maybe<string>;
  excerpt?: Maybe<string>;
  cover?: Maybe<Relation<WireMedia>>;
  body?: Maybe<WireRichText>;
  tags?: Maybe<Relation<WireTag>[]>;
  author?: Maybe<string>;
  committee?: Maybe<Relation<WireCommittee>>;
}

export interface WireCommittee {
  id: number | string;
  name?: Maybe<string>;
  /** Populated at depth 2, when the committee itself is a relation. */
  logo?: Maybe<{
    onDark?: Maybe<Relation<WireMedia>>;
    onLight?: Maybe<Relation<WireMedia>>;
    icon?: Maybe<Relation<WireMedia>>;
  }>;
  slug?: Maybe<string>;
  active?: Maybe<boolean>;
  city?: Maybe<string>;
  region?: Maybe<string>;
  location?: Maybe<{ latitude?: Maybe<number>; longitude?: Maybe<number> }>;
  universities?: Maybe<
    {
      name?: Maybe<string>;
      shortName?: Maybe<string>;
      website?: Maybe<string>;
    }[]
  >;
  description?: Maybe<string>;
  email?: Maybe<string>;
  website?: Maybe<string>;
  socials?: Maybe<{ platform?: Maybe<string>; url?: Maybe<string> }[]>;
}

export interface WireExperience extends WireDocument {
  kind?: Maybe<string>;
  title?: Maybe<string>;
  featured?: Maybe<boolean>;
  studentName?: Maybe<string>;
  degree?: Maybe<string>;
  role?: Maybe<string>;
  homeUniversity?: Maybe<string>;
  committee?: Maybe<Relation<WireCommittee>>;
  country?: Maybe<string>;
  city?: Maybe<string>;
  hostCompany?: Maybe<string>;
  startDate?: Maybe<string>;
  endDate?: Maybe<string>;
  quote?: Maybe<string>;
  photo?: Maybe<Relation<WireMedia>>;
  body?: Maybe<WireRichText>;
}

export interface WireEvent extends WireDocument {
  title?: Maybe<string>;
  startsAt?: Maybe<string>;
  endsAt?: Maybe<string>;
  excerpt?: Maybe<string>;
  location?: Maybe<{
    online?: Maybe<boolean>;
    name?: Maybe<string>;
    city?: Maybe<string>;
    address?: Maybe<string>;
  }>;
  registrationUrl?: Maybe<string>;
  committee?: Maybe<Relation<WireCommittee>>;
  cover?: Maybe<Relation<WireMedia>>;
  body?: Maybe<WireRichText>;
}

/**
 * A row of a committee page's `sections`: `blockType` says which block it
 * is, and so which of the fields it has (`apps/cms/AGENTS.md`).
 */
export interface WireSectionRow {
  id?: Maybe<string>;
  blockType?: Maybe<string>;
  heading?: Maybe<string>;
  intro?: Maybe<string>;
  stats?: Maybe<WireStat[]>;
  linkLabel?: Maybe<string>;
  /** Plain text in `ctaBand`, rich text in `imageText`. */
  body?: Maybe<string | WireRichText>;
  button?: Maybe<WireLink>;
  link?: Maybe<WireLink>;
  image?: Maybe<Relation<WireMedia>>;
  items?: Maybe<WireItem[]>;
  imageSide?: Maybe<string>;
  tone?: Maybe<string>;
  images?: Maybe<
    {
      id?: Maybe<string>;
      image?: Maybe<Relation<WireMedia>>;
      caption?: Maybe<string>;
    }[]
  >;
  logos?: Maybe<
    {
      id?: Maybe<string>;
      image?: Maybe<Relation<WireMedia>>;
      name?: Maybe<string>;
      url?: Maybe<string>;
    }[]
  >;
  quote?: Maybe<string>;
  questions?: Maybe<
    {
      id?: Maybe<string>;
      question?: Maybe<string>;
      answer?: Maybe<WireRichText>;
    }[]
  >;
  name?: Maybe<string>;
  role?: Maybe<string>;
  photo?: Maybe<Relation<WireMedia>>;
}

/** Home, about or join of a committee site, and every committee page. */
export interface WireSitePage {
  hero?: Maybe<WireHero>;
  sections?: Maybe<WireSectionRow[]>;
}

/**
 * A committee page in a relationship: populated, or a bare id when the
 * reader cannot see it. Only the id is read; the site looks the page up
 * among the committee's published pages.
 */
export interface WireCommitteePageRef {
  id: number | string;
}

/** `committee-pages`: a committee's own page. */
export interface WireCommitteePage extends WireDocument, WireSitePage {
  title?: Maybe<string>;
  committee?: Maybe<Relation<WireCommittee>>;
}

/** `committee-sites`: a committee's own site, one per committee. */
export interface WireCommitteeSite {
  id: number | string;
  committee?: Maybe<Relation<WireCommittee>>;
  enabled?: Maybe<boolean>;
  menu?: Maybe<Relation<WireCommitteePageRef>[]>;
  home?: Maybe<WireSitePage>;
  about?: Maybe<WireSitePage>;
  join?: Maybe<WireSitePage>;
  seo?: Maybe<WireSeo>;
  updatedAt?: Maybe<string>;
  createdAt?: Maybe<string>;
}

export interface WireFaq {
  id: number | string;
  question?: Maybe<string>;
  answer?: Maybe<WireRichText>;
  category?: Maybe<string>;
}

export interface WireTeamMember {
  id: number | string;
  name?: Maybe<string>;
  role?: Maybe<string>;
  photo?: Maybe<Relation<WireMedia>>;
  linkedin?: Maybe<string>;
}

/** `GET /api/<collection>` */
export interface WireList<T> {
  docs: T[];
  totalDocs?: number;
}

/** A document read with `locale=all`: localised fields keyed by locale. */
export interface WireSlugs {
  id: number | string;
  slug?: Maybe<Partial<Record<string, Maybe<string>>>>;
}
