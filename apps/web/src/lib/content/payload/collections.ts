import { defaultLocale, locales } from "@iaeste/validators/locale";

import type {
  Committee,
  CommitteeRef,
  EventItem,
  Experience,
  FaqCategory,
  FaqItem,
  Locale,
  LocalizedSlugs,
  Post,
  TeamMember,
} from "../types";
import type { MapContext } from "./shared";
import type {
  Maybe,
  Relation,
  WireCommittee,
  WireEvent,
  WireExperience,
  WireFaq,
  WirePost,
  WireSlugs,
  WireTeamMember,
} from "./wire";
import { lexicalToBlocks } from "./lexical";
import { isPopulated, mapMedia } from "./media";
import { compact, id, mapSeo, str } from "./shared";

/**
 * Slugs per locale from a `locale=all` read. A document not yet translated
 * has no slug of its own in that language; it keeps the Spanish one, which
 * is also what localised listings return through fallback.
 */
export function mapSlugs(
  wire: Maybe<WireSlugs>,
  fallback: string,
): LocalizedSlugs {
  const base = str(wire?.slug?.[defaultLocale]) ?? fallback;
  return Object.fromEntries(
    locales.map((locale) => [locale, str(wire?.slug?.[locale]) ?? base]),
  ) as LocalizedSlugs;
}

interface Slugged {
  slug?: Maybe<string>;
  id: number | string;
}

/** Slug in the page's locale; falls back to the id for untitled drafts. */
function slugOf(wire: Slugged): string {
  return str(wire.slug) ?? id(wire.id);
}

function dates(wire: {
  publishedAt?: Maybe<string>;
  updatedAt?: Maybe<string>;
  createdAt?: Maybe<string>;
}) {
  const updatedAt = wire.updatedAt ?? wire.createdAt ?? "";
  return {
    publishedAt: wire.publishedAt ?? wire.createdAt ?? updatedAt,
    updatedAt,
  };
}

export function mapPost(
  wire: WirePost,
  slugs: Maybe<WireSlugs>,
  ctx: MapContext,
): Post {
  const slug = slugOf(wire);
  const tags = (wire.tags ?? []).flatMap((tag) =>
    isPopulated(tag) && str(tag.name) ? [str(tag.name) ?? ""] : [],
  );
  return compact({
    id: id(wire.id),
    slug,
    slugs: mapSlugs(slugs, slug),
    title: str(wire.title) ?? "",
    excerpt: str(wire.excerpt) ?? "",
    cover: mapMedia(wire.cover, ctx.mediaOrigin),
    body: lexicalToBlocks(wire.body, ctx.mediaOrigin),
    tags,
    author: str(wire.author),
    committee: committeeRef(wire.committee),
    seo: mapSeo(wire.seo, ctx),
    ...dates(wire),
  });
}

const regionNames = new Map<Locale, Intl.DisplayNames>();

/** A country name in the page's language: `DE` → «Alemania» / "Germany". */
export function countryName(code: string, locale: Locale): string {
  let names = regionNames.get(locale);
  if (!names) {
    names = new Intl.DisplayNames([locale], { type: "region" });
    regionNames.set(locale, names);
  }
  try {
    return names.of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
}

/** The owning committee, when the relationship came back populated. */
function committeeRef(
  wire: Maybe<Relation<WireCommittee>>,
): CommitteeRef | undefined {
  if (!isPopulated(wire)) return undefined;
  const slug = str(wire.slug);
  return slug ? { slug, name: str(wire.name) ?? slug } : undefined;
}

export function mapExperience(
  wire: WireExperience,
  slugs: Maybe<WireSlugs>,
  ctx: MapContext,
): Experience {
  const slug = slugOf(wire);
  const code = str(wire.country);
  const quote = str(wire.quote) ?? "";
  const seo = mapSeo(wire.seo, ctx);
  return compact({
    id: id(wire.id),
    kind: wire.kind === "volunteer" ? "volunteer" : "internship",
    slug,
    slugs: mapSlugs(slugs, slug),
    title: str(wire.title) ?? "",
    person: str(wire.studentName) ?? "",
    photo: mapMedia(wire.photo, ctx.mediaOrigin),
    country: code ? countryName(code, ctx.locale) : undefined,
    countryCode: code?.toUpperCase(),
    city: str(wire.city),
    hostOrganisation: str(wire.hostCompany),
    degree: str(wire.degree),
    role: str(wire.role),
    homeUniversity: str(wire.homeUniversity),
    committeeSlug: isPopulated(wire.committee)
      ? str(wire.committee.slug)
      : undefined,
    committee: committeeRef(wire.committee),
    startDate: str(wire.startDate),
    endDate: str(wire.endDate),
    quote,
    // Experiences have no summary field: the SEO description, else the quote.
    excerpt: seo?.description ?? quote,
    body: lexicalToBlocks(wire.body, ctx.mediaOrigin),
    featured: wire.featured ?? undefined,
    seo,
    ...dates(wire),
  });
}

const ONLINE: Record<Locale, string> = {
  es: "En línea",
  en: "Online",
  ca: "En línia",
};

export function mapEvent(
  wire: WireEvent,
  slugs: Maybe<WireSlugs>,
  ctx: MapContext,
): EventItem {
  const slug = slugOf(wire);
  const location = wire.location;
  const online = location?.online ?? false;
  const city = str(location?.city);
  const place =
    str(location?.name) ??
    (online ? ONLINE[ctx.locale] : undefined) ??
    str(location?.address) ??
    city ??
    "";
  return compact({
    id: id(wire.id),
    slug,
    slugs: mapSlugs(slugs, slug),
    title: str(wire.title) ?? "",
    excerpt: str(wire.excerpt) ?? "",
    startsAt: wire.startsAt ?? "",
    endsAt: str(wire.endsAt),
    place,
    city,
    online: online || undefined,
    registrationUrl: str(wire.registrationUrl),
    cover: mapMedia(wire.cover, ctx.mediaOrigin),
    body: lexicalToBlocks(wire.body, ctx.mediaOrigin),
    committee: committeeRef(wire.committee),
    seo: mapSeo(wire.seo, ctx),
    updatedAt: wire.updatedAt ?? wire.createdAt ?? "",
  });
}

/** Autonomous communities, keyed as the CMS stores them. */
const REGIONS: Record<string, Record<Locale, string>> = {
  andalucia: { es: "Andalucía", en: "Andalusia", ca: "Andalusia" },
  aragon: { es: "Aragón", en: "Aragon", ca: "Aragó" },
  asturias: { es: "Asturias", en: "Asturias", ca: "Astúries" },
  baleares: {
    es: "Illes Balears",
    en: "Balearic Islands",
    ca: "Illes Balears",
  },
  canarias: { es: "Canarias", en: "Canary Islands", ca: "Canàries" },
  cantabria: { es: "Cantabria", en: "Cantabria", ca: "Cantàbria" },
  "castilla-la-mancha": {
    es: "Castilla-La Mancha",
    en: "Castilla-La Mancha",
    ca: "Castella - la Manxa",
  },
  "castilla-y-leon": {
    es: "Castilla y León",
    en: "Castile and León",
    ca: "Castella i Lleó",
  },
  cataluna: { es: "Cataluña", en: "Catalonia", ca: "Catalunya" },
  "comunidad-valenciana": {
    es: "Comunidad Valenciana",
    en: "Valencian Community",
    ca: "Comunitat Valenciana",
  },
  extremadura: { es: "Extremadura", en: "Extremadura", ca: "Extremadura" },
  galicia: { es: "Galicia", en: "Galicia", ca: "Galícia" },
  madrid: {
    es: "Comunidad de Madrid",
    en: "Community of Madrid",
    ca: "Comunitat de Madrid",
  },
  murcia: {
    es: "Región de Murcia",
    en: "Region of Murcia",
    ca: "Regió de Múrcia",
  },
  navarra: { es: "Navarra", en: "Navarre", ca: "Navarra" },
  "pais-vasco": { es: "País Vasco", en: "Basque Country", ca: "País Basc" },
  "la-rioja": { es: "La Rioja", en: "La Rioja", ca: "La Rioja" },
  ceuta: { es: "Ceuta", en: "Ceuta", ca: "Ceuta" },
  melilla: { es: "Melilla", en: "Melilla", ca: "Melilla" },
};

/** Committees without a position cannot be drawn and are left out. */
export function mapCommittee(
  wire: WireCommittee,
  ctx: MapContext,
): Committee | null {
  const lat = wire.location?.latitude;
  const lng = wire.location?.longitude;
  const city = str(wire.city);
  if (typeof lat !== "number" || typeof lng !== "number" || !city) return null;
  const region = str(wire.region);
  const instagram = (wire.socials ?? []).find(
    (social) => social.platform === "instagram",
  );
  return compact({
    id: id(wire.id),
    slug: str(wire.slug) ?? id(wire.id),
    name: str(wire.name) ?? city,
    city,
    region: region ? (REGIONS[region]?.[ctx.locale] ?? region) : "",
    universities: (wire.universities ?? []).flatMap((university) => {
      const name = str(university.name);
      return name ? [name] : [];
    }),
    lat,
    lng,
    email: str(wire.email),
    website: str(wire.website),
    instagram: str(instagram?.url),
    active: wire.active ?? false,
  });
}

const FAQ_CATEGORIES = new Set<FaqCategory>([
  "students",
  "companies",
  "universities",
  "general",
]);

export function mapFaq(wire: WireFaq, ctx: MapContext): FaqItem | null {
  const question = str(wire.question);
  const category = wire.category as FaqCategory;
  if (!question || !FAQ_CATEGORIES.has(category)) return null;
  return {
    id: id(wire.id),
    question,
    answer: lexicalToBlocks(wire.answer, ctx.mediaOrigin),
    category,
  };
}

export function mapTeamMember(
  wire: WireTeamMember,
  ctx: MapContext,
): TeamMember | null {
  const name = str(wire.name);
  if (!name) return null;
  return compact({
    id: id(wire.id),
    name,
    role: str(wire.role) ?? "",
    photo: mapMedia(wire.photo, ctx.mediaOrigin),
    linkedin: str(wire.linkedin),
  });
}

/** The fields a post card needs, for list reads. */
export const POST_LIST_FIELDS = [
  "title",
  "slug",
  "excerpt",
  "cover",
  "publishedAt",
  "tags",
  "author",
  "committee",
  "seo",
  "updatedAt",
  "createdAt",
];

/** The fields an event card needs, for list reads. */
export const EVENT_LIST_FIELDS = [
  "title",
  "slug",
  "startsAt",
  "endsAt",
  "excerpt",
  "location",
  "registrationUrl",
  "committee",
  "cover",
  "seo",
  "updatedAt",
];
