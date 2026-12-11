import type { ImageKey } from "@iaeste/content-seed/images";
import { IMAGES } from "@iaeste/content-seed/images";

import type {
  ListingPageKey,
  Locale,
  StaticPage,
  StaticPageKey,
} from "./types";
import { image } from "./fixtures/media";

type ListingCopy = Pick<StaticPage, "title" | "lead" | "cta" | "seo">;

/** Date the copy below last changed, for sitemaps. */
const UPDATED_AT = "2026-12-11";

/**
 * Headings for the collection indexes. The CMS has no page for these (their
 * content is the collection itself), so the copy is part of the site and is
 * the same whichever content source is active.
 */
const pages: Record<Locale, Record<ListingPageKey, ListingCopy>> = {
  es: {
    experiences: {
      title: "Experiencias",
      lead: "Estudiantes que se han ido de prácticas con IAESTE cuentan cómo les fue.",
      seo: {
        title: "Opiniones y experiencias de estudiantes",
        description:
          "Estudiantes que se han ido de prácticas con IAESTE cuentan cómo les fue, dónde estuvieron, qué hicieron y qué se llevan de todo ello.",
      },
    },
    blog: {
      title: "Blog",
      lead: "Cómo funciona IAESTE, novedades de la red y guías para irte de prácticas.",
      seo: {
        title: "Blog de prácticas en el extranjero",
        description:
          "Cómo se consigue una plaza, cuánto cuesta, qué plazos hay y en qué se diferencia de Erasmus prácticas, explicado por quienes lo organizamos.",
      },
    },
    events: {
      title: "Eventos",
      lead: "Sesiones informativas, encuentros y actividades de los comités.",
      seo: {
        title: "Eventos y sesiones informativas",
        description:
          "Sesiones informativas, encuentros y actividades de los comités de IAESTE en universidades de toda España, con la fecha y el lugar de cada una.",
      },
    },
    committees: {
      title: "Comités locales",
      lead: "Cada comité es un grupo de estudiantes de una universidad. Es tu primer contacto con IAESTE.",
      cta: { label: "Mi universidad no está", href: "/committees#info" },
      seo: {
        title: "Comités locales en universidades de España",
        description:
          "Busca el comité de IAESTE de tu universidad y escríbele para empezar a participar. Si todavía no hay, te ayudamos a encontrar uno cerca o a crear uno.",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      lead: "Lo que más nos preguntan estudiantes, empresas y universidades.",
      seo: {
        title: "Preguntas frecuentes sobre las prácticas",
        description:
          "Quién puede irse, cuánto cuesta, cuánto duran las prácticas y cómo se reparten las plazas, además de las dudas de empresas y universidades.",
      },
    },
  },
  en: {
    experiences: {
      title: "Experiences",
      lead: "Students who went abroad with IAESTE on how their internship went.",
      seo: {
        title: "Student reviews and experiences",
        description:
          "Students who have been on an IAESTE internship on how it went, where they were, what they did and what they took away from it.",
      },
    },
    blog: {
      title: "Blog",
      lead: "How IAESTE works, news from the network and guides to going abroad.",
      seo: {
        title: "Blog on internships abroad",
        description:
          "How to get a place, what it costs, which deadlines there are and how it differs from an Erasmus traineeship, explained by the people who run it.",
      },
    },
    events: {
      title: "Events",
      lead: "Information sessions, meetups and committee activities.",
      seo: {
        title: "Events and information sessions",
        description:
          "Information sessions, meetups and activities run by IAESTE committees at universities across Spain, with the date and place of each one.",
      },
    },
    committees: {
      title: "Local committees",
      lead: "Each committee is a group of students at one university. It is your first contact with IAESTE.",
      cta: { label: "My university is not listed", href: "/committees#info" },
      seo: {
        title: "Local committees at Spanish universities",
        description:
          "Find the IAESTE committee at your university and write to it to start taking part. If there is none yet, we will help you find one nearby or start one.",
      },
    },
    faq: {
      title: "Frequently asked questions",
      lead: "What students, companies and universities ask us most.",
      seo: {
        title: "Questions about the internships",
        description:
          "Who can go, what it costs, how long the internships last and how places are shared out, plus what companies and universities ask us.",
      },
    },
  },
  ca: {
    experiences: {
      title: "Experiències",
      lead: "Estudiants que han marxat de pràctiques amb IAESTE expliquen com els va anar.",
      seo: {
        title: "Opinions i experiències d'estudiants",
        description:
          "Estudiants que han marxat de pràctiques amb IAESTE expliquen com els va anar, on van ser, què hi van fer i què se n'enduen de tot plegat.",
      },
    },
    blog: {
      title: "Blog",
      lead: "Com funciona IAESTE, novetats de la xarxa i guies per anar-te'n de pràctiques.",
      seo: {
        title: "Blog de pràctiques a l'estranger",
        description:
          "Com s'aconsegueix una plaça, quant costa, quins terminis hi ha i en què es diferencia d'Erasmus pràctiques, explicat pels qui ho organitzem.",
      },
    },
    events: {
      title: "Esdeveniments",
      lead: "Sessions informatives, trobades i activitats dels comitès.",
      seo: {
        title: "Esdeveniments i sessions informatives",
        description:
          "Sessions informatives, trobades i activitats dels comitès d'IAESTE a universitats de tot Espanya, amb la data i el lloc de cadascuna.",
      },
    },
    committees: {
      title: "Comitès locals",
      lead: "Cada comitè és un grup d'estudiants d'una universitat. És el teu primer contacte amb IAESTE.",
      cta: { label: "La meva universitat no hi és", href: "/committees#info" },
      seo: {
        title: "Comitès locals a universitats d'Espanya",
        description:
          "Busca el comitè d'IAESTE de la teva universitat i escriu-li per començar a participar. Si encara no n'hi ha, t'ajudem a trobar-ne un a prop o a crear-lo.",
      },
    },
    faq: {
      title: "Preguntes freqüents",
      lead: "El que més ens pregunten estudiants, empreses i universitats.",
      seo: {
        title: "Preguntes freqüents sobre les pràctiques",
        description:
          "Qui pot marxar, quant costa, quant duren les pràctiques i com es reparteixen les places, a més dels dubtes d'empreses i universitats.",
      },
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
