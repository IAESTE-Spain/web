/** Site settings: the national office's contact address and profiles. */
export const settingsCopy = {
  es: {
    cookieBanner: {
      title: "Cookies",
      text: "Usamos cookies propias para recordar tus preferencias y saber cómo nos has conocido. Puedes aceptarlas o rechazarlas, y la web funciona igual.",
    },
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
        "Comité Español para el Intercambio de Estudiantes Técnicos, miembro de IAESTE desde 1951. Prácticas técnicas remuneradas en más de 100 países.",
    },
    seo: {
      description:
        "Prácticas técnicas remuneradas en el extranjero para estudiantes universitarios, gestionadas por una red de comités locales en toda España.",
    },
  },
  en: {
    cookieBanner: {
      title: "Cookies",
      text: "We use our own cookies to remember your preferences and see how you found us. You can accept or reject them, and the site works the same either way.",
    },
    footer: {
      about:
        "The Spanish Committee for the Exchange of Technical Students, an IAESTE member since 1951. Paid technical internships in more than 100 countries.",
    },
    seo: {
      description:
        "Paid technical internships abroad for university students, run by a network of local committees across Spain.",
    },
  },
  ca: {
    cookieBanner: {
      title: "Galetes",
      text: "Fem servir galetes pròpies per recordar les teves preferències i saber com ens has conegut. Pots acceptar-les o rebutjar-les, i el web funciona igual.",
    },
    footer: {
      about:
        "Comitè Espanyol per a l'Intercanvi d'Estudiants Tècnics, membre d'IAESTE des del 1951. Pràctiques tècniques remunerades en més de 100 països.",
    },
    seo: {
      description:
        "Pràctiques tècniques remunerades a l'estranger per a estudiants universitaris, gestionades per una xarxa de comitès locals arreu d'Espanya.",
    },
  },
};
