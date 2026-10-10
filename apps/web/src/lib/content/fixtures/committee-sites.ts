import type {
  CommitteeProfile,
  CommitteeSite,
  HomePage,
  Locale,
  Media,
  StaticPage,
} from "../types";
import type { CommitteeSiteCopy } from "./committee-site-seed";
import type { Localized } from "./helpers";
import { committeeSites } from "./committee-site-seed";
import { committees } from "./committees";
import { p, rich } from "./helpers";

/**
 * Committee sites, with the copy the CMS seed publishes
 * (`apps/cms/src/seed/data/committee-sites.ts`) in the shapes the Payload
 * source maps it to (`../payload/sites.ts`), so a page reads the same from
 * either backend. The images are the ones the seed attaches.
 */
const UPDATED_AT = "2026-10-08";

const ALT: Localized<string> = {
  es: "Fondo decorativo azul marino con el emblema de IAESTE",
  en: "Decorative navy background with the IAESTE emblem",
  ca: "Fons decoratiu blau marí amb l'emblema d'IAESTE",
};

const SECTION_ALT: Localized<string> = {
  es: "Ilustración decorativa con el emblema de IAESTE sobre fondo azul",
  en: "Decorative illustration with the IAESTE emblem on a blue background",
  ca: "Il·lustració decorativa amb l'emblema d'IAESTE sobre fons blau",
};

function image(
  file: string,
  width: number,
  height: number,
  alt: string,
): Media {
  return { url: `/images/${file}`, alt, width, height };
}

type SiteLink = CommitteeSiteCopy["home"]["hero"]["primaryCta"];

interface SiteCopy {
  home: Omit<HomePage, "audiences" | "updatedAt">;
  about: Omit<StaticPage, "key" | "updatedAt">;
  join: Omit<StaticPage, "key" | "updatedAt">;
}

function cta({ label, type, url }: SiteLink) {
  return { label, href: type === "internal" ? "/get-involved" : (url ?? "") };
}

function lleidaCopy(locale: Locale): SiteCopy | null {
  const seed = committeeSites.find((entry) => entry.committeeSlug === "lleida");
  if (!seed) return null;
  const { home, about, join } = seed[locale];
  const alt = ALT[locale];
  return {
    home: {
      hero: {
        eyebrow: home.hero.eyebrow,
        title: home.hero.heading,
        lead: home.hero.subheading,
        image: image("placeholder-hero-1.jpg", 2400, 1500, alt),
        primary: cta(home.hero.primaryCta),
      },
      facts: home.stats,
      about: {
        title: home.about.heading,
        lead: home.about.intro,
        link: { label: home.about.linkLabel, href: "/about" },
      },
      cta: {
        title: home.cta.heading,
        lead: home.cta.body,
        image: image("placeholder-hero-2.jpg", 2400, 1500, alt),
        primary: cta(home.cta.button),
      },
    },
    about: {
      title: about.hero.heading,
      lead: about.hero.subheading,
      heroImage: image("placeholder-hero-3.jpg", 2400, 1350, alt),
      sections: [
        {
          kind: "text",
          id: "who-we-are",
          heading: about.whoWeAre.heading,
          body: rich(...about.whoWeAre.body.map((text) => p(text))),
          image: image(
            "placeholder-section-1.jpg",
            1200,
            800,
            SECTION_ALT[locale],
          ),
        },
      ],
      facts: [],
      team: { title: about.team.heading, lead: about.team.intro },
    },
    join: {
      title: join.hero.heading,
      lead: join.hero.subheading,
      heroImage: image("placeholder-hero-4.jpg", 2400, 1350, alt),
      sections: [
        {
          kind: "list",
          id: "volunteer",
          heading: join.volunteer.heading,
          intro: join.volunteer.intro,
          style: "cards",
          items: join.volunteer.items,
        },
      ],
      form: { title: join.form.heading, lead: join.form.intro },
    },
  };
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
  };
}

export function committeeSitesFor(locale: Locale): CommitteeSite[] {
  const committee = lleidaProfile(locale);
  if (!committee) return [];
  const copy = lleidaCopy(locale);
  if (!copy) return [];
  return [
    {
      id: "site-lleida",
      committee,
      home: {
        ...copy.home,
        audiences: { items: [] },
        updatedAt: UPDATED_AT,
      },
      about: { key: "about", ...copy.about, updatedAt: UPDATED_AT },
      join: { key: "get-involved", ...copy.join, updatedAt: UPDATED_AT },
      updatedAt: UPDATED_AT,
    },
  ];
}
