import type { HomePage, Locale, SiteSettings, SourcedFact } from "../types";
import type { Localized } from "./helpers";

const IAESTE_ORG = {
  name: "iaeste.org",
  url: "https://iaeste.org/countries",
  checkedAt: "2026-09-24",
};
const OLD_SITE = {
  name: "iaeste.es",
  url: "https://iaeste.es/sobre-iaeste/",
  checkedAt: "2026-09-24",
};

export function settingsFor(locale: Locale): SiteSettings {
  return {
    name: locale === "es" ? "IAESTE España" : "IAESTE Spain",
    description:
      locale === "es"
        ? "Prácticas técnicas remuneradas en el extranjero para estudiantes universitarios, gestionadas por una red de comités locales en toda España."
        : "Paid technical internships abroad for university students, run by a network of local committees across Spain.",
    emails: { general: "office@iaeste.es", companies: "office@iaeste.es" },
    applicationUrl: "https://iaeste.smartsimple.ie/",
    footer: { legalName: "IAESTE España" },
    office: {
      name:
        locale === "es"
          ? "Secretariado Nacional de IAESTE España"
          : "IAESTE Spain National Office",
      lines: [
        "Universitat Politècnica de València, Edificio 8K",
        "Camino de Vera s/n",
        "46022 Valencia",
      ],
    },
    socials: [
      {
        network: "instagram",
        url: "https://www.instagram.com/iaeste_spain/",
        handle: "@iaeste_spain",
      },
      {
        network: "linkedin",
        url: "https://www.linkedin.com/company/iaeste-spain/",
        handle: "IAESTE Spain",
      },
      {
        network: "facebook",
        url: "https://www.facebook.com/iaeste.es/",
        handle: "iaeste.es",
      },
      {
        network: "x",
        url: "https://x.com/iaeste_spain",
        handle: "@iaeste_spain",
      },
    ],
  };
}

const facts: Localized<SourcedFact[]> = {
  es: [
    {
      value: "1948",
      label: "IAESTE nace en Londres",
      scope: "worldwide",
      source: OLD_SITE,
    },
    {
      value: "1951",
      label: "España se une a la red",
      scope: "spain",
      source: OLD_SITE,
    },
    {
      value: "100+",
      label: "países con prácticas IAESTE",
      scope: "worldwide",
      source: IAESTE_ORG,
    },
    {
      value: "374.000+",
      label: "estudiantes de prácticas desde 1948",
      scope: "worldwide",
      source: IAESTE_ORG,
    },
  ],
  en: [
    {
      value: "1948",
      label: "IAESTE is founded in London",
      scope: "worldwide",
      source: OLD_SITE,
    },
    {
      value: "1951",
      label: "Spain joins the network",
      scope: "spain",
      source: OLD_SITE,
    },
    {
      value: "100+",
      label: "countries with IAESTE internships",
      scope: "worldwide",
      source: IAESTE_ORG,
    },
    {
      value: "374,000+",
      label: "students placed since 1948",
      scope: "worldwide",
      source: IAESTE_ORG,
    },
  ],
};

const home: Localized<Omit<HomePage, "facts">> = {
  es: {
    updatedAt: "2026-09-24",
    hero: {
      title: "Prácticas en el extranjero, con toda una red detrás",
      lead: "IAESTE España es una red de estudiantes voluntarios en universidades de todo el país. Conseguimos prácticas técnicas remuneradas fuera de España para estudiantes de ingeniería, ciencias y arquitectura.",
      image: {
        url: "/images/placeholder-hero-1.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 2400,
        height: 1500,
      },
      primary: { label: "Quiero irme de prácticas", href: "/students" },
      secondary: { label: "Encuentra tu comité", href: "/committees" },
    },
    audiences: {
      items: [
        {
          key: "students",
          title: "Estudiantes",
          summary:
            "Prácticas pagadas de 6 semanas a un año en empresas, laboratorios y universidades de otros países.",
          href: "/students",
          cta: "Cómo irte",
        },
        {
          key: "get-involved",
          title: "Únete",
          summary:
            "Entra en el comité de tu universidad, o funda uno donde todavía no lo hay.",
          href: "/get-involved",
          cta: "Formar parte",
        },
        {
          key: "companies",
          title: "Empresas",
          summary:
            "Acoge a estudiantes técnicos de otros países con el perfil que necesitas, sin coste de gestión.",
          href: "/companies",
          cta: "Ofrecer una práctica",
        },
        {
          key: "universities",
          title: "Universidades",
          summary:
            "Haz de tu centro un miembro de IAESTE y abre plazas en el extranjero a tus estudiantes.",
          href: "/universities",
          cta: "Ser centro miembro",
        },
      ],
    },
    about: {
      title: "Una plaza aquí es una plaza fuera",
      lead: "IAESTE no es una bolsa de empleo. Funciona por intercambio, y lo mueven los propios estudiantes.",
      steps: [
        {
          title: "Tu comité consigue una práctica",
          body: "Estudiantes de tu universidad encuentran una empresa de tu ciudad dispuesta a acoger a alguien de otro país.",
        },
        {
          title: "La plaza se intercambia",
          body: "IAESTE intercambia esa práctica con otro de los países miembros de la red.",
        },
        {
          title: "Te vas tú",
          body: "Una plaza en el extranjero queda para tu comité. Al llegar, te recibe IAESTE del país de destino.",
        },
      ],
    },
    network: {
      title: "Una red de comités en toda España",
      lead: "Cada comité local es un grupo de estudiantes de tu universidad. Consiguen empresas, reciben a quien llega y deciden quién se va. Si en tu campus no hay, puedes fundarlo.",
      cta: { label: "Únete o funda un comité", href: "/get-involved" },
    },
    experiences: {
      title: "Contado por quienes lo viven",
      lead: "Personas de la red, en primera persona.",
    },
    cta: {
      title: "Empieza por tu comité",
      lead: "Cuéntanos tu ciudad, tu universidad y lo que estudias, y te decimos cómo participar.",
      image: {
        url: "/images/placeholder-hero-2.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 2400,
        height: 1500,
      },
      primary: { label: "Quiero información", href: "/students#info" },
      secondary: { label: "Escríbenos", href: "/contact" },
    },
  },
  en: {
    updatedAt: "2026-09-24",
    hero: {
      title: "Internships abroad, with a whole network behind you",
      lead: "IAESTE Spain is a network of student volunteers at universities across the country. We find paid technical internships outside Spain for students of engineering, science and architecture.",
      image: {
        url: "/images/placeholder-hero-1.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 2400,
        height: 1500,
      },
      primary: { label: "I want to go abroad", href: "/students" },
      secondary: { label: "Find your committee", href: "/committees" },
    },
    audiences: {
      items: [
        {
          key: "students",
          title: "Students",
          summary:
            "Paid internships of 6 weeks to a year at companies, labs and universities in other countries.",
          href: "/students",
          cta: "How to go",
        },
        {
          key: "get-involved",
          title: "Get involved",
          summary:
            "Join the committee at your university, or start one where there is none yet.",
          href: "/get-involved",
          cta: "Join in",
        },
        {
          key: "companies",
          title: "Companies",
          summary:
            "Host technical students from abroad with the profile you need, with no management fee.",
          href: "/companies",
          cta: "Offer an internship",
        },
        {
          key: "universities",
          title: "Universities",
          summary:
            "Make your school an IAESTE member and open places abroad to your students.",
          href: "/universities",
          cta: "Become a member",
        },
      ],
    },
    about: {
      title: "A place here is a place abroad",
      lead: "IAESTE is not a job board. It works as an exchange, and students run it.",
      steps: [
        {
          title: "Your committee finds an internship",
          body: "Students at your university find a company in your city willing to host someone from abroad.",
        },
        {
          title: "The place is exchanged",
          body: "IAESTE exchanges that internship with another member country in the network.",
        },
        {
          title: "You go",
          body: "A place abroad goes to your committee. When you land, IAESTE in the host country meets you.",
        },
      ],
    },
    network: {
      title: "A network of committees across Spain",
      lead: "Each local committee is a group of students at your university. They find companies, welcome new arrivals and decide who goes. If your campus has none, you can start one.",
      cta: { label: "Join or start a committee", href: "/get-involved" },
    },
    experiences: {
      title: "Told by the people living it",
      lead: "People from the network, in their own words.",
    },
    cta: {
      title: "Start with your committee",
      lead: "Tell us your city, your university and what you study, and we will tell you how to take part.",
      image: {
        url: "/images/placeholder-hero-2.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 2400,
        height: 1500,
      },
      primary: { label: "Get information", href: "/students#info" },
      secondary: { label: "Write to us", href: "/contact" },
    },
  },
};

export function homeFor(locale: Locale): HomePage {
  return { ...home[locale], facts: facts[locale] };
}
