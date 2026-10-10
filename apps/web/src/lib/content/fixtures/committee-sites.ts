import { locales } from "@iaeste/validators/locale";

import type {
  CommitteePage,
  CommitteeProfile,
  CommitteeSite,
  CommitteeSitePage,
  LinkedLogo,
  Locale,
  Media,
} from "../types";
import type { CommitteeSiteCopy } from "./committee-site-seed";
import type { Localized } from "./helpers";
import { committeeExperiences } from "./committee-experience-seed";
import { committeePages } from "./committee-page-seed";
import { committeeSites } from "./committee-site-seed";
import { committees } from "./committees";
import { p, rich } from "./helpers";

/**
 * Committee sites and committee pages, with the copy and sections the CMS
 * seed publishes (`apps/cms/src/seed/data/committee-sites.ts` and
 * `committee-pages.ts`) in the shapes the Payload source maps them to
 * (`../payload/sections.ts`), so a page reads the same from either backend.
 * The photos and logos are the committee's own, as the seed attaches them.
 */
const UPDATED_AT = "2026-10-08";

interface Photo {
  file: string;
  width: number;
  height: number;
  /** Where the people are, so crops keep them in frame. */
  focalPoint?: Media["focalPoint"];
  alt: Localized<string>;
}

const PHOTOS = {
  hero: {
    file: "lleida-hero.webp",
    width: 2048,
    height: 1536,
    focalPoint: { x: 60, y: 62 },
    alt: {
      es: "Una estudiante con la camiseta de IAESTE LC Lleida, de espaldas y con los brazos abiertos, frente a un valle entre montañas",
      en: "A student in an IAESTE LC Lleida T-shirt, seen from behind with her arms open, facing a valley between mountains",
      ca: "Una estudiant amb la samarreta d'IAESTE LC Lleida, d'esquena i amb els braços oberts, davant d'una vall entre muntanyes",
    },
  },
  auctionDinner: {
    file: "lleida-auction-dinner.webp",
    width: 1920,
    height: 1440,
    focalPoint: { x: 50, y: 45 },
    alt: {
      es: "Estudiantes de IAESTE de varios comités cenan juntos durante la subasta nacional",
      en: "IAESTE students from several committees having dinner together during the national auction",
      ca: "Estudiants d'IAESTE de diversos comitès sopen junts durant la subhasta nacional",
    },
  },
  assemblyDinner: {
    file: "lleida-assembly-dinner-2024.webp",
    width: 1440,
    height: 1920,
    focalPoint: { x: 50, y: 48 },
    alt: {
      es: "Miembros de IAESTE Lleida cenan juntos en una mesa larga después de la asamblea general de 2024",
      en: "IAESTE Lleida members having dinner at a long table after the 2024 general assembly",
      ca: "Membres d'IAESTE Lleida sopen junts en una taula llarga després de l'assemblea general del 2024",
    },
  },
  assembly: {
    file: "lleida-assembly-2024.webp",
    width: 1280,
    height: 1706,
    focalPoint: { x: 50, y: 66 },
    alt: {
      es: "Asamblea general ordinaria de IAESTE Lleida de 2024: el equipo presenta junto a la pantalla y los socios escuchan sentados",
      en: "IAESTE Lleida's 2024 ordinary general assembly: the team presents by the screen while members listen",
      ca: "Assemblea general ordinària d'IAESTE Lleida del 2024: l'equip presenta al costat de la pantalla i els socis escolten asseguts",
    },
  },
  zaragoza: {
    file: "lleida-auction-zaragoza.webp",
    width: 1440,
    height: 1920,
    focalPoint: { x: 50, y: 56 },
    alt: {
      es: "Foto de grupo de los comités de IAESTE España en la subasta nacional de Zaragoza, con banderas de IAESTE Spain e IAESTE Aragón",
      en: "Group photo of IAESTE Spain's committees at the national auction in Zaragoza, with IAESTE Spain and IAESTE Aragón banners",
      ca: "Foto de grup dels comitès d'IAESTE Espanya a la subhasta nacional de Saragossa, amb banderes d'IAESTE Spain i IAESTE Aragón",
    },
  },
  joan: {
    file: "lleida-joan-cabos.jpg",
    width: 800,
    height: 800,
    alt: {
      es: "Joan Cabós, CEO de Factory Data",
      en: "Joan Cabós, CEO of Factory Data",
      ca: "Joan Cabós, CEO de Factory Data",
    },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

export function photo(key: PhotoKey, locale: Locale, caption?: string): Media {
  const { file, alt, ...rest }: Photo = PHOTOS[key];
  return {
    url: `/images/${file}`,
    alt: alt[locale],
    ...rest,
    ...(caption ? { caption } : {}),
  };
}

/** The about page's photo carousel. */
const GALLERY: Localized<{ heading: string; photos: [PhotoKey, string][] }> = {
  es: {
    heading: "El comité, en fotos",
    photos: [
      ["zaragoza", "La subasta nacional en Zaragoza"],
      ["auctionDinner", "Cena de la subasta nacional"],
      ["assemblyDinner", "Cena después de la asamblea de 2024"],
    ],
  },
  en: {
    heading: "The committee in pictures",
    photos: [
      ["zaragoza", "The national auction in Zaragoza"],
      ["auctionDinner", "Dinner at the national auction"],
      ["assemblyDinner", "Dinner after the 2024 assembly"],
    ],
  },
  ca: {
    heading: "El comitè, en fotos",
    photos: [
      ["zaragoza", "La subhasta nacional a Saragossa"],
      ["auctionDinner", "Sopar de la subhasta nacional"],
      ["assemblyDinner", "Sopar després de l'assemblea del 2024"],
    ],
  },
};

const SUPPORTERS_HEADING: Localized<string> = {
  es: "Con el apoyo de",
  en: "With the support of",
  ca: "Amb el suport de",
};

const supporter = (
  file: string,
  width: number,
  height: number,
  name: string,
  href: string,
): LinkedLogo => ({ url: `/images/${file}`, width, height, alt: name, href });

const SUPPORTERS: LinkedLogo[] = [
  supporter(
    "logo-udl.png",
    1200,
    474,
    "Universitat de Lleida",
    "https://www.udl.cat/",
  ),
  supporter(
    "logo-alumni-udl.png",
    601,
    387,
    "Alumni UdL",
    "https://alumni.udl.cat/",
  ),
  supporter(
    "logo-diputacio-lleida.png",
    1024,
    404,
    "Diputació de Lleida",
    "https://www.diputaciolleida.cat/",
  ),
  supporter(
    "logo-paeria.png",
    1135,
    568,
    "Ajuntament de Lleida",
    "https://www.paeria.cat/",
  ),
];

type SiteLink = CommitteeSiteCopy["home"]["hero"]["primaryCta"];

function cta({ label, type, url }: SiteLink) {
  return { label, href: type === "internal" ? "/get-involved" : (url ?? "") };
}

const paragraphs = (body: string[]) => rich(...body.map((text) => p(text)));

/** Lleida's home, about and join, section by section as the seed has them. */
function lleidaPages(
  locale: Locale,
): Pick<CommitteeSite, "home" | "about" | "join"> | null {
  const seed = committeeSites.find((entry) => entry.committeeSlug === "lleida");
  if (!seed) return null;
  const { home, about, join } = seed[locale];
  const gallery = GALLERY[locale];
  const homePage: CommitteeSitePage = {
    hero: {
      eyebrow: home.hero.eyebrow,
      title: home.hero.heading,
      lead: home.hero.subheading,
      image: photo("hero", locale),
      primary: cta(home.hero.primaryCta),
    },
    sections: [
      { kind: "figures", id: "lleida-home-figures", facts: home.stats },
      {
        kind: "exchange",
        id: "lleida-home-exchange",
        heading: home.about.heading,
        intro: home.about.intro,
        link: { label: home.about.linkLabel, href: "/about" },
      },
      { kind: "upcomingEvents", id: "lleida-home-events" },
      { kind: "experiences", id: "lleida-home-experiences" },
      { kind: "latestPosts", id: "lleida-home-posts" },
      {
        kind: "ctaBand",
        id: "lleida-home-cta",
        heading: home.cta.heading,
        body: home.cta.body,
        button: cta(home.cta.button),
        image: photo("auctionDinner", locale),
      },
    ],
  };
  const aboutPage: CommitteeSitePage = {
    hero: {
      title: about.hero.heading,
      lead: about.hero.subheading,
      image: photo("assemblyDinner", locale),
    },
    sections: [
      {
        kind: "imageText",
        id: "lleida-about-who",
        heading: about.whoWeAre.heading,
        body: paragraphs(about.whoWeAre.body),
        image: photo("assembly", locale),
        imageSide: "right",
        tone: "light",
      },
      {
        kind: "carousel",
        id: "lleida-about-photos",
        heading: gallery.heading,
        images: gallery.photos.map(([key, caption]) =>
          photo(key, locale, caption),
        ),
        tone: "light",
      },
      {
        kind: "team",
        id: "lleida-about-team",
        heading: about.team.heading,
        intro: about.team.intro,
      },
      {
        kind: "logos",
        id: "lleida-about-supporters",
        heading: SUPPORTERS_HEADING[locale],
        logos: SUPPORTERS,
      },
      { kind: "contact", id: "lleida-about-contact" },
      { kind: "ctaBand", id: "lleida-about-cta" },
    ],
  };
  const joinPage: CommitteeSitePage = {
    hero: {
      title: join.hero.heading,
      lead: join.hero.subheading,
      image: photo("zaragoza", locale),
    },
    sections: [
      {
        kind: "cards",
        id: "lleida-join-teams",
        heading: join.volunteer.heading,
        intro: join.volunteer.intro,
        items: join.volunteer.items,
      },
      {
        kind: "joinForm",
        id: "lleida-join-form",
        heading: join.form.heading,
        intro: join.form.intro,
      },
    ],
  };
  return { home: homePage, about: aboutPage, join: joinPage };
}

/** The hosting company's words, which the page for companies quotes. */
function hostingTestimonial() {
  const story = committeeExperiences.find(
    (experience) => experience.hostCompany === "Factory Data",
  );
  if (!story) throw new Error("Factory Data's testimonial is missing");
  return story;
}

const factoryData = hostingTestimonial();

/** Every committee's own pages, in `locale`, with the committee they belong to. */
export function committeePagesFor(
  locale: Locale,
): (CommitteePage & { committeeSlug: string })[] {
  return committeePages.map(({ committeeSlug, id, copy }) => {
    const page = copy[locale];
    return {
      committeeSlug,
      id,
      title: page.title,
      slug: page.slug,
      slugs: Object.fromEntries(
        locales.map((other) => [other, copy[other].slug]),
      ) as Record<Locale, string>,
      updatedAt: UPDATED_AT,
      hero: {
        eyebrow: page.hero.eyebrow,
        title: page.hero.heading,
        lead: page.hero.subheading,
        image: photo("assembly", locale),
        primary: { label: page.hero.cta, href: "mailto:iaeste@udl.cat" },
      },
      sections: [
        {
          kind: "imageText",
          id: `${id}-talent`,
          heading: page.talent.heading,
          body: paragraphs(page.talent.body),
          image: photo("hero", locale),
          imageSide: "right",
          tone: "light",
        },
        {
          kind: "imageText",
          id: `${id}-paperwork`,
          heading: page.paperwork.heading,
          body: paragraphs(page.paperwork.body),
          image: photo("assemblyDinner", locale),
          imageSide: "left",
          tone: "navy",
        },
        {
          kind: "quote",
          id: `${id}-quote`,
          quote: factoryData.quote[locale],
          name: factoryData.studentName,
          role: page.quoteRole,
          photo: photo("joan", locale),
          tone: "light",
        },
        {
          kind: "ctaBand",
          id: `${id}-cta`,
          heading: page.closing.heading,
          body: page.closing.body,
          button: { label: page.closing.button, href: "/companies" },
          image: photo("zaragoza", locale),
        },
      ],
    };
  });
}

const REGION: Localized<string> = {
  es: "Cataluña",
  en: "Catalonia",
  ca: "Catalunya",
};

const DESCRIPTION: Localized<string> = {
  es: "Comité local de IAESTE en la Universitat de Lleida desde 2007. Estudiantes voluntarios que buscan prácticas en empresas de Lleida para estudiantes de otros países y plazas fuera para los de la UdL.",
  en: "The IAESTE local committee at the Universitat de Lleida since 2007. Student volunteers who find internships at Lleida companies for students from abroad, and places abroad for UdL students.",
  ca: "Comitè local d'IAESTE a la Universitat de Lleida des del 2007. Estudiants voluntaris que busquen pràctiques en empreses de Lleida per a estudiants d'altres països i places a fora per als de la UdL.",
};

function lleidaProfile(locale: Locale): CommitteeProfile | null {
  const lleida = committees.find((committee) => committee.slug === "lleida");
  if (!lleida) return null;
  const logo = (file: string, width: number, height: number): Media => ({
    url: `/images/${file}`,
    alt: lleida.name,
    width,
    height,
  });
  return {
    ...lleida,
    region: REGION[locale],
    description: DESCRIPTION[locale],
    socials: [
      {
        network: "instagram",
        url: "https://www.instagram.com/iaeste.lleida/",
        handle: "@iaeste.lleida",
      },
      {
        network: "linkedin",
        url: "https://www.linkedin.com/company/iaeste-lleida/",
        handle: "iaeste-lleida",
      },
      {
        network: "tiktok",
        url: "https://www.tiktok.com/@iaeste.lleida",
        handle: "@iaeste.lleida",
      },
      {
        network: "x",
        url: "https://x.com/IAESTELCLleida",
        handle: "@IAESTELCLleida",
      },
    ],
    logo: {
      onDark: logo("lleida-logo-on-dark.png", 1600, 478),
      onLight: logo("lleida-logo-on-light.png", 1600, 478),
      icon: logo("lleida-icon.png", 512, 512),
    },
  };
}

export function committeeSitesFor(locale: Locale): CommitteeSite[] {
  const committee = lleidaProfile(locale);
  const pages = lleidaPages(locale);
  if (!committee || !pages) return [];
  const menu = committeePagesFor(locale)
    .filter((page) => page.committeeSlug === committee.slug)
    .map(({ title, slug }) => ({ title, slug }));
  return [
    {
      id: "site-lleida",
      committee,
      ...pages,
      menu,
      updatedAt: UPDATED_AT,
    },
  ];
}
