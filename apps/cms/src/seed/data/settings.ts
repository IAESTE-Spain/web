/**
 * Site settings from public sources, checked 2026-09-25: the contact
 * address and profiles on the old iaeste.es and on iaeste.org's Spain page
 * (https://iaeste.org/member-countries/spain), which also lists the YouTube
 * channel. The old site's footer showed iaestesp@gmail.com, but its company
 * pages, its legal notice and iaeste.org all use office@iaeste.es.
 */
export const settingsCopy = {
  es: {
    emails: { general: "office@iaeste.es", companies: "office@iaeste.es" },
    socials: [
      {
        platform: "instagram" as const,
        url: "https://www.instagram.com/iaeste_spain/",
      },
      {
        platform: "linkedin" as const,
        url: "https://www.linkedin.com/company/iaeste-spain/",
      },
      {
        platform: "facebook" as const,
        url: "https://www.facebook.com/iaeste.es/",
      },
      { platform: "x" as const, url: "https://x.com/iaeste_spain" },
      {
        platform: "youtube" as const,
        url: "https://www.youtube.com/@iaestespain2461",
      },
    ],
    applicationUrl: "https://iaeste.smartsimple.ie/",
    footer: {
      legalName: "IAESTE España",
      about:
        "Asociación de estudiantes sin ánimo de lucro, miembro de IAESTE desde 1951. Prácticas técnicas remuneradas en el extranjero.",
    },
    seo: {
      description:
        "Prácticas técnicas remuneradas en el extranjero para estudiantes universitarios, gestionadas por una red de comités locales en toda España.",
    },
  },
  en: {
    footer: {
      about:
        "A non-profit student association, an IAESTE member since 1951. Paid technical internships abroad.",
    },
    seo: {
      description:
        "Paid technical internships abroad for university students, run by a network of local committees across Spain.",
    },
  },
};
