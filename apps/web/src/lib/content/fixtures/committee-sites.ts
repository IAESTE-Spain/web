import type {
  CommitteeProfile,
  CommitteeSite,
  HomePage,
  Locale,
  Media,
  StaticPage,
} from "../types";
import type { Localized } from "./helpers";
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
};

const SECTION_ALT: Localized<string> = {
  es: "Ilustración decorativa con el emblema de IAESTE sobre fondo azul",
  en: "Decorative illustration with the IAESTE emblem on a blue background",
};

function image(
  file: string,
  width: number,
  height: number,
  alt: string,
): Media {
  return { url: `/images/${file}`, alt, width, height };
}

interface SiteCopy {
  home: Omit<HomePage, "facts" | "audiences" | "updatedAt">;
  about: Omit<StaticPage, "key" | "updatedAt">;
  join: Omit<StaticPage, "key" | "updatedAt">;
}

function lleidaCopy(locale: Locale): SiteCopy {
  const alt = ALT[locale];
  const heroHome = image("placeholder-hero-1.jpg", 2400, 1500, alt);
  const heroCta = image("placeholder-hero-2.jpg", 2400, 1500, alt);
  const heroAbout = image("placeholder-hero-3.jpg", 2400, 1350, alt);
  const heroJoin = image("placeholder-hero-4.jpg", 2400, 1350, alt);
  const section = image(
    "placeholder-section-1.jpg",
    1200,
    800,
    SECTION_ALT[locale],
  );
  const write = { href: "mailto:iaeste@udl.cat" };

  if (locale === "es") {
    return {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          title: "Prácticas en el extranjero desde Lleida",
          lead: "Somos el comité local de IAESTE en la Universitat de Lleida. Estudiantes voluntarios que buscan prácticas en empresas de Lleida para estudiantes de otros países y, a cambio, plazas fuera para estudiantes de la UdL.",
          image: heroHome,
          primary: { label: "Únete al comité", href: "/get-involved" },
        },
        about: {
          title: "Por cada estudiante que se va, acogemos a uno de fuera",
          lead: "Así funciona el intercambio en Lleida. Cada práctica que consigue el comité en una empresa de aquí para un estudiante extranjero abre una plaza en otro país para un estudiante de la UdL.",
          link: { label: "Conoce el comité", href: "/about" },
        },
        cta: {
          title: "¿Estudias en la UdL?",
          lead: "Pásate por el despacho 3.06 de la calle de Jaume II, 71, o escríbenos y te contamos cómo funciona.",
          image: heroCta,
          primary: { label: "Escríbenos", ...write },
        },
      },
      about: {
        title: "Quiénes somos",
        lead: "El comité local de IAESTE en la Universitat de Lleida.",
        heroImage: heroAbout,
        sections: [
          {
            kind: "text",
            id: "who-we-are",
            heading: "Un comité de estudiantes de la UdL",
            body: rich(
              p(
                "IAESTE LC Lleida es el comité local de IAESTE en la Universitat de Lleida. Lo formamos estudiantes voluntarios.",
              ),
              p(
                "Por cada estudiante de la UdL que se va de prácticas al extranjero, acogemos en Lleida a un estudiante en prácticas de otro país. Cuando llega, le ayudamos con el visado y el alojamiento.",
              ),
              p(
                "Nos encuentras en el despacho 3.06 de la calle de Jaume II, 71, en iaeste@udl.cat y en el 973 70 33 64.",
              ),
            ),
            image: section,
          },
        ],
        facts: [],
        team: {
          title: "El equipo",
          lead: "Las personas que llevan el comité este curso.",
        },
      },
      join: {
        title: "Únete al comité",
        lead: "Si estudias en la Universitat de Lleida, puedes formar parte de IAESTE Lleida. El trabajo se reparte entre todos y cada uno elige dónde ayudar.",
        heroImage: heroJoin,
        sections: [
          {
            kind: "list",
            id: "volunteer",
            heading: "Qué harás",
            intro: "Estas son las tareas del comité. Puedes probar varias.",
            style: "cards",
            items: [
              {
                title: "Empresas",
                description:
                  "Buscas empresas de Lleida que acojan a un estudiante de otro país. Cada una que dice que sí es una plaza fuera para alguien de la UdL.",
              },
              {
                title: "Acogida",
                description:
                  "Ayudas a quien llega a Lleida con el visado y el alojamiento.",
              },
              {
                title: "Comunicación",
                description:
                  "Llevas las redes del comité en Instagram, LinkedIn y TikTok y das a conocer IAESTE en la universidad.",
              },
            ],
          },
        ],
        form: {
          title: "Apúntate",
          lead: "Déjanos tus datos y alguien del comité te escribirá.",
        },
      },
    };
  }

  return {
    home: {
      hero: {
        eyebrow: "Universitat de Lleida",
        title: "Internships abroad from Lleida",
        lead: "We are the IAESTE local committee at the Universitat de Lleida. Student volunteers who find internships at Lleida companies for students from other countries and, in return, places abroad for UdL students.",
        image: heroHome,
        primary: { label: "Join the committee", href: "/get-involved" },
      },
      about: {
        title: "For every student who leaves, we host one from abroad",
        lead: "This is how the exchange works in Lleida. Every internship the committee finds at a local company for a student from abroad opens a place in another country for a UdL student.",
        link: { label: "Meet the committee", href: "/about" },
      },
      cta: {
        title: "Do you study at the UdL?",
        lead: "Drop by office 3.06 at carrer de Jaume II, 71, or write to us and we will tell you how it works.",
        image: heroCta,
        primary: { label: "Write to us", ...write },
      },
    },
    about: {
      title: "About us",
      lead: "The IAESTE local committee at the Universitat de Lleida.",
      heroImage: heroAbout,
      sections: [
        {
          kind: "text",
          id: "who-we-are",
          heading: "A committee of UdL students",
          body: rich(
            p(
              "IAESTE LC Lleida is the IAESTE local committee at the Universitat de Lleida. We are student volunteers.",
            ),
            p(
              "For every UdL student who goes abroad on an internship, we host an intern from another country in Lleida. When they arrive, we help them with their visa and housing.",
            ),
            p(
              "You can find us in office 3.06 at carrer de Jaume II, 71, at iaeste@udl.cat and on 973 70 33 64.",
            ),
          ),
          image: section,
        },
      ],
      facts: [],
      team: {
        title: "The team",
        lead: "The people running the committee this year.",
      },
    },
    join: {
      title: "Join the committee",
      lead: "If you study at the Universitat de Lleida, you can be part of IAESTE Lleida. The work is shared and everyone chooses where to help.",
      heroImage: heroJoin,
      sections: [
        {
          kind: "list",
          id: "volunteer",
          heading: "What you will do",
          intro: "These are the committee's tasks. You can try several.",
          style: "cards",
          items: [
            {
              title: "Companies",
              description:
                "You look for Lleida companies that will host a student from another country. Every one that says yes is a place abroad for someone at the UdL.",
            },
            {
              title: "Welcome",
              description:
                "You help new arrivals in Lleida with their visa and housing.",
            },
            {
              title: "Communication",
              description:
                "You run the committee's Instagram, LinkedIn and TikTok and make IAESTE known around the university.",
            },
          ],
        },
      ],
      form: {
        title: "Sign up",
        lead: "Leave your details and someone from the committee will write to you.",
      },
    },
  };
}

const REGION: Localized<string> = { es: "Cataluña", en: "Catalonia" };

function lleidaProfile(locale: Locale): CommitteeProfile | null {
  const lleida = committees.find((committee) => committee.slug === "lleida");
  if (!lleida) return null;
  return {
    ...lleida,
    region: REGION[locale],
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
    ],
  };
}

export function committeeSitesFor(locale: Locale): CommitteeSite[] {
  const committee = lleidaProfile(locale);
  if (!committee) return [];
  const copy = lleidaCopy(locale);
  return [
    {
      id: "site-lleida",
      committee,
      home: {
        ...copy.home,
        facts: [],
        audiences: { items: [] },
        updatedAt: UPDATED_AT,
      },
      about: { key: "about", ...copy.about, updatedAt: UPDATED_AT },
      join: { key: "get-involved", ...copy.join, updatedAt: UPDATED_AT },
      updatedAt: UPDATED_AT,
    },
  ];
}
