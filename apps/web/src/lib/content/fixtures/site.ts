import type { Fact, HomePage, Locale, SiteSettings } from "../types";
import type { Localized } from "./helpers";
import { pick } from "./helpers";

export function settingsFor(locale: Locale): SiteSettings {
  return {
    name: pick(
      { es: "IAESTE España", en: "IAESTE Spain", ca: "IAESTE Espanya" },
      locale,
    ),
    description: pick(
      {
        es: "Prácticas técnicas remuneradas en el extranjero para estudiantes universitarios, gestionadas por una red de comités locales en toda España.",
        en: "Paid technical internships abroad for university students, run by a network of local committees across Spain.",
        ca: "Pràctiques tècniques remunerades a l'estranger per a estudiants universitaris, gestionades per una xarxa de comitès locals arreu d'Espanya.",
      },
      locale,
    ),
    emails: { general: "office@iaeste.es", companies: "office@iaeste.es" },
    applicationUrl: "https://iaeste.smartsimple.ie/",
    footer: {
      legalName: "IAESTE España",
      about: pick(
        {
          es: "Comité Español para el Intercambio de Estudiantes Técnicos, miembro de IAESTE desde 1951. Prácticas técnicas remuneradas en más de 100 países.",
          en: "The Spanish Committee for the Exchange of Technical Students, an IAESTE member since 1951. Paid technical internships in more than 100 countries.",
          ca: "Comitè Espanyol per a l'Intercanvi d'Estudiants Tècnics, membre d'IAESTE des de 1951. Pràctiques tècniques remunerades en més de 100 països.",
        },
        locale,
      ),
    },
    office: {
      name: pick(
        {
          es: "Secretaría General de IAESTE España",
          en: "IAESTE Spain General Secretariat",
          ca: "Secretaria General d'IAESTE Espanya",
        },
        locale,
      ),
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
  ca: [
    {
      value: "100+",
      label: "països amb pràctiques d'IAESTE",
      scope: "worldwide",
    },
    {
      value: "374 000+",
      label: "estudiants en pràctiques des de 1948",
      scope: "worldwide",
    },
    { value: "8", label: "comitès locals a Espanya", scope: "spain" },
    {
      value: "60",
      label: "estudiants surten d'Espanya cada any",
      scope: "spain",
    },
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
  ca: {
    updatedAt: "2026-09-25",
    hero: {
      title: "Pràctiques a l'estranger, amb tota una xarxa al darrere",
      lead: "IAESTE Espanya és una xarxa d'estudiants voluntaris a universitats de tot el país. Aconseguim pràctiques tècniques remunerades en més de 100 països per a estudiants d'enginyeria, ciències i arquitectura.",
      image: {
        url: "/images/placeholder-hero-1.jpg",
        alt: "Fons decoratiu blau marí amb l'emblema d'IAESTE",
        width: 2400,
        height: 1500,
      },
      primary: { label: "Vull anar-me'n de pràctiques", href: "/students" },
      secondary: { label: "Troba el teu comitè", href: "/committees" },
    },
    audiences: {
      items: [
        {
          key: "students",
          title: "Estudiants",
          summary:
            "Pràctiques pagades de 4 a 52 setmanes en empreses, laboratoris i universitats d'altres països. La plaça te la guanyes treballant al teu comitè.",
          href: "/students",
          cta: "Com anar-te'n",
        },
        {
          key: "get-involved",
          title: "Uneix-t'hi",
          summary:
            "Entra al comitè de la teva universitat, o funda'n un on encara no n'hi ha.",
          href: "/get-involved",
          cta: "Formar-ne part",
        },
        {
          key: "companies",
          title: "Empreses",
          summary:
            "Acull un estudiant tècnic d'un altre país amb el perfil que necessites, sense cost de gestió.",
          href: "/companies",
          cta: "Oferir pràctiques",
        },
        {
          key: "universities",
          title: "Universitats",
          summary:
            "Fes de la teva escola o facultat un centre membre i obre places a l'estranger als teus estudiants.",
          href: "/universities",
          cta: "Ser centre membre",
        },
      ],
    },
    about: {
      title: "Una plaça aquí és una plaça a fora",
      lead: "IAESTE no és una borsa de treball. Cada oferta de pràctiques que un comitè aconsegueix a la seva ciutat es canvia, una per una, per una plaça en un altre país. Funciona així des de 1948.",
    },
    network: {
      title: "Vuit comitès arreu d'Espanya",
      lead: "Cada comitè local és un grup d'estudiants de la teva universitat. Aconsegueixen empreses, reben qui arriba i decideixen qui marxa. Si al teu campus no n'hi ha cap, t'ajudem a fundar-ne un.",
      cta: { label: "Uneix-t'hi o funda un comitè", href: "/get-involved" },
    },
    experiences: {
      title: "Explicat per qui ho viu",
      lead: "Persones de la xarxa, en primera persona.",
    },
    cta: {
      title: "Comença pel teu comitè",
      lead: "Explica'ns la teva ciutat, la teva universitat i què estudies, i et direm com participar.",
      image: {
        url: "/images/placeholder-hero-2.jpg",
        alt: "Fons decoratiu blau marí amb l'emblema d'IAESTE",
        width: 2400,
        height: 1500,
      },
      primary: { label: "Vull informació", href: "/students#info" },
      secondary: { label: "Escriu-nos", href: "/contact" },
    },
  },
};

export function homeFor(locale: Locale): HomePage {
  return { ...home[locale], facts: facts[locale] };
}
