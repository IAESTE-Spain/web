import type { Fact, HomePage, Locale, SiteSettings } from "../types";
import type { Localized } from "./helpers";

export function settingsFor(locale: Locale): SiteSettings {
  return {
    name: locale === "es" ? "IAESTE España" : "IAESTE Spain",
    description:
      locale === "es"
        ? "Prácticas técnicas remuneradas en el extranjero para estudiantes universitarios, gestionadas por una red de comités locales en toda España."
        : "Paid technical internships abroad for university students, run by a network of local committees across Spain.",
    emails: { general: "office@iaeste.es", companies: "office@iaeste.es" },
    applicationUrl: "https://iaeste.smartsimple.ie/",
    footer: {
      legalName: "IAESTE España",
      about:
        locale === "es"
          ? "Comité Español para el Intercambio de Estudiantes Técnicos, miembro de IAESTE desde 1951. Prácticas técnicas remuneradas en más de 100 países."
          : "The Spanish Committee for the Exchange of Technical Students, an IAESTE member since 1951. Paid technical internships in more than 100 countries.",
    },
    office: {
      name:
        locale === "es"
          ? "Secretaría General de IAESTE España"
          : "IAESTE Spain General Secretariat",
      lines: [
        "Universitat Politècnica de València, Edificio 8K",
        "Camino de Vera s/n",
        "46022 Valencia",
        "+34 963 699 480",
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
      {
        network: "youtube",
        url: "https://www.youtube.com/@iaestespain2461",
        handle: "IAESTE Spain",
      },
    ],
  };
}

const facts: Localized<Fact[]> = {
  es: [
    { value: "100+", label: "países con prácticas IAESTE", scope: "worldwide" },
    {
      value: "374 000+",
      label: "estudiantes de prácticas desde 1948",
      scope: "worldwide",
    },
    { value: "8", label: "comités locales en España", scope: "spain" },
    {
      value: "60",
      label: "estudiantes salen de España cada año",
      scope: "spain",
    },
  ],
  en: [
    {
      value: "100+",
      label: "countries with IAESTE internships",
      scope: "worldwide",
    },
    {
      value: "374 000+",
      label: "students sent on internships since 1948",
      scope: "worldwide",
    },
    { value: "8", label: "local committees in Spain", scope: "spain" },
    { value: "60", label: "students leave Spain every year", scope: "spain" },
  ],
};

const home: Localized<Omit<HomePage, "facts">> = {
  es: {
    updatedAt: "2026-09-25",
    hero: {
      title: "Prácticas en el extranjero, con toda una red detrás",
      lead: "IAESTE España es una red de estudiantes voluntarios en universidades de todo el país. Conseguimos prácticas técnicas remuneradas en más de 100 países para estudiantes de ingeniería, ciencias y arquitectura.",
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
            "Prácticas pagadas de 4 a 52 semanas en empresas, laboratorios y universidades de otros países. La plaza te la ganas trabajando en tu comité.",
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
            "Acoge a un estudiante técnico de otro país con el perfil que necesitas, sin coste de gestión.",
          href: "/companies",
          cta: "Ofrecer una práctica",
        },
        {
          key: "universities",
          title: "Universidades",
          summary:
            "Haz de tu escuela o facultad un centro miembro y abre plazas en el extranjero a tus estudiantes.",
          href: "/universities",
          cta: "Ser centro miembro",
        },
      ],
    },
    about: {
      title: "Una plaza aquí es una plaza fuera",
      lead: "IAESTE no es una bolsa de empleo. Cada práctica que un comité consigue en su ciudad se cambia, una por una, por una plaza en otro país. Así funciona desde 1948.",
    },
    network: {
      title: "Ocho comités en toda España",
      lead: "Cada comité local es un grupo de estudiantes de tu universidad. Consiguen empresas, reciben a quien llega y deciden quién se va. Si en tu campus no hay ninguno, te ayudamos a fundarlo.",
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
    updatedAt: "2026-09-25",
    hero: {
      title: "Internships abroad, with a whole network behind you",
      lead: "IAESTE Spain is a network of student volunteers at universities across the country. We find paid technical internships in more than 100 countries for students of engineering, science and architecture.",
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
            "Paid internships of 4 to 52 weeks at companies, labs and universities in other countries. You earn your place by working in your committee.",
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
            "Host a technical student from another country with the profile you need, with no management fee.",
          href: "/companies",
          cta: "Offer an internship",
        },
        {
          key: "universities",
          title: "Universities",
          summary:
            "Make your school or faculty a member centre and open places abroad to your students.",
          href: "/universities",
          cta: "Become a member",
        },
      ],
    },
    about: {
      title: "A place here is a place abroad",
      lead: "IAESTE is not a job board. Every internship a committee finds in its city is swapped, one for one, for a place in another country. It has worked that way since 1948.",
    },
    network: {
      title: "Eight committees across Spain",
      lead: "Each local committee is a group of students at your university. They find companies, welcome new arrivals and decide who goes. If your campus has none, we will help you start one.",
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
