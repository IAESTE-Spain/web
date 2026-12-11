import type { ImageKey } from "@iaeste/content-seed/images";
import { IMAGES } from "@iaeste/content-seed/images";

import type {
  ListingPageKey,
  Locale,
  StaticPage,
  StaticPageKey,
} from "./types";
import { image } from "./fixtures/media";

type ListingCopy = Pick<StaticPage, "title" | "lead" | "cta">;

/** Date the copy below last changed, for sitemaps. */
const UPDATED_AT = "2026-09-24";

/**
 * Headings for the collection indexes. The CMS has no page for these (their
 * content is the collection itself), so the copy is part of the site and is
 * the same whichever content source is active.
 */
const pages: Record<Locale, Record<ListingPageKey, ListingCopy>> = {
  es: {
    experiences: {
      title: "Experiencias",
      lead: "Personas de la red cuentan lo que han vivido con IAESTE.",
    },
    blog: {
      title: "Blog",
      lead: "Cómo funciona IAESTE, novedades de la red y guías para irte de prácticas.",
    },
    events: {
      title: "Eventos",
      lead: "Sesiones informativas, encuentros y actividades de los comités.",
    },
    committees: {
      title: "Comités locales",
      lead: "Cada comité es un grupo de estudiantes de una universidad. Es tu primer contacto con IAESTE.",
      cta: { label: "Mi universidad no está", href: "/committees#info" },
    },
    faq: {
      title: "Preguntas frecuentes",
      lead: "Lo que más nos preguntan estudiantes, empresas y universidades.",
    },
  },
  en: {
    experiences: {
      title: "Experiences",
      lead: "People from the network on what IAESTE has meant to them.",
    },
    blog: {
      title: "Blog",
      lead: "How IAESTE works, news from the network and guides to going abroad.",
    },
    events: {
      title: "Events",
      lead: "Information sessions, meetups and committee activities.",
    },
    committees: {
      title: "Local committees",
      lead: "Each committee is a group of students at one university. It is your first contact with IAESTE.",
      cta: { label: "My university is not listed", href: "/committees#info" },
    },
    faq: {
      title: "Frequently asked questions",
      lead: "What students, companies and universities ask us most.",
    },
  },
  ca: {
    experiences: {
      title: "Experiències",
      lead: "Persones de la xarxa expliquen el que han viscut amb IAESTE.",
    },
    blog: {
      title: "Blog",
      lead: "Com funciona IAESTE, novetats de la xarxa i guies per anar-te'n de pràctiques.",
    },
    events: {
      title: "Esdeveniments",
      lead: "Sessions informatives, trobades i activitats dels comitès.",
    },
    committees: {
      title: "Comitès locals",
      lead: "Cada comitè és un grup d'estudiants d'una universitat. És el teu primer contacte amb IAESTE.",
      cta: { label: "La meva universitat no hi és", href: "/committees#info" },
    },
    faq: {
      title: "Preguntes freqüents",
      lead: "El que més ens pregunten estudiants, empreses i universitats.",
    },
  },
};

/**
 * A committee's site lists only that committee's documents, so its leads
 * name the committee instead of the national network. Indexes a committee
 * site does not have keep the national copy.
 */
const committeePages: Record<
  Locale,
  Partial<Record<ListingPageKey, (name: string) => ListingCopy>>
> = {
  es: {
    experiences: (name) => ({
      title: "Experiencias",
      lead: `Personas de ${name}, en primera persona.`,
    }),
    blog: (name) => ({
      title: "Blog",
      lead: `Noticias y artículos de ${name}.`,
    }),
    events: (name) => ({
      title: "Eventos",
      lead: `Sesiones informativas, encuentros y actividades de ${name}.`,
    }),
  },
  en: {
    experiences: (name) => ({
      title: "Experiences",
      lead: `People from ${name}, in their own words.`,
    }),
    blog: (name) => ({
      title: "Blog",
      lead: `News and articles from ${name}.`,
    }),
    events: (name) => ({
      title: "Events",
      lead: `Information sessions, meetups and activities run by ${name}.`,
    }),
  },
  ca: {
    experiences: (name) => ({
      title: "Experiències",
      lead: `Persones de ${name}, en primera persona.`,
    }),
    blog: (name) => ({
      title: "Blog",
      lead: `Notícies i articles de ${name}.`,
    }),
    events: (name) => ({
      title: "Esdeveniments",
      lead: `Sessions informatives, trobades i activitats de ${name}.`,
    }),
  },
};

/** The national site's hero photos; committee sites show none of these. */
const heroImages: Partial<Record<ListingPageKey, ImageKey>> = {
  experiences: "heroExperiences",
  committees: "heroCommittees",
};

const LISTING_KEYS = new Set<StaticPageKey>(
  Object.keys(pages.es) as ListingPageKey[],
);

export function isListingPage(key: StaticPageKey): key is ListingPageKey {
  return LISTING_KEYS.has(key);
}

/**
 * The heading of a collection index. Pass the committee on a committee's
 * site.
 */
export function listingPage(
  key: ListingPageKey,
  locale: Locale,
  committee?: { name: string },
): StaticPage {
  const copy =
    (committee && committeePages[locale][key]?.(committee.name)) ??
    pages[locale][key];
  const hero = committee ? undefined : heroImages[key];
  return {
    key,
    sections: [],
    updatedAt: UPDATED_AT,
    ...copy,
    ...(hero ? { heroImage: image(IMAGES[hero], locale) } : {}),
  };
}
