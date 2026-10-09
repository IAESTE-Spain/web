/**
 * Copy for the committee sites the seed creates, in Spanish, English and
 * Catalan.
 * Only facts the committee publishes itself (`committees.md`): no figures,
 * people or testimonials. Images are attached by `../committee-sites.ts`.
 */

interface Link {
  label: string;
  type: "internal" | "external";
  page?: "join";
  url?: string;
}

interface Item {
  title: string;
  description: string;
}

export interface CommitteeSiteCopy {
  home: {
    hero: {
      eyebrow: string;
      heading: string;
      subheading: string;
      primaryCta: Link;
    };
    about: { heading: string; intro: string; linkLabel: string };
    cta: { heading: string; body: string; button: Link };
  };
  about: {
    hero: { heading: string; subheading: string };
    /** One string per paragraph. */
    whoWeAre: { heading: string; body: string[] };
    team: { heading: string; intro: string };
  };
  join: {
    hero: { heading: string; subheading: string };
    volunteer: { heading: string; intro: string; items: Item[] };
    form: { heading: string; intro: string };
  };
}

export interface CommitteeSiteSeed {
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  es: CommitteeSiteCopy;
  en: CommitteeSiteCopy;
  ca: CommitteeSiteCopy;
}

const joinLink = (label: string): Link => ({
  label,
  type: "internal",
  page: "join",
});

const lleidaEmail = (label: string): Link => ({
  label,
  type: "external",
  url: "mailto:iaeste@udl.cat",
});

export const committeeSites: CommitteeSiteSeed[] = [
  {
    committeeSlug: "lleida",
    es: {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          heading: "Prácticas en el extranjero desde Lleida",
          subheading:
            "Somos el comité local de IAESTE en la Universitat de Lleida. Estudiantes voluntarios que buscan prácticas en empresas de Lleida para estudiantes de otros países y, a cambio, plazas fuera para estudiantes de la UdL.",
          primaryCta: joinLink("Únete al comité"),
        },
        about: {
          heading: "Por cada estudiante que se va, acogemos a uno de fuera",
          intro:
            "Así funciona el intercambio en Lleida. Cada práctica que consigue el comité en una empresa de aquí para un estudiante extranjero abre una plaza en otro país para un estudiante de la UdL.",
          linkLabel: "Conoce el comité",
        },
        cta: {
          heading: "¿Estudias en la UdL?",
          body: "Pásate por el despacho 3.06 de la calle de Jaume II, 71, o escríbenos y te contamos cómo funciona.",
          button: lleidaEmail("Escríbenos"),
        },
      },
      about: {
        hero: {
          heading: "Quiénes somos",
          subheading: "El comité local de IAESTE en la Universitat de Lleida.",
        },
        whoWeAre: {
          heading: "Un comité de estudiantes de la UdL",
          body: [
            "IAESTE LC Lleida es el comité local de IAESTE en la Universitat de Lleida. Lo formamos estudiantes voluntarios.",
            "Por cada estudiante de la UdL que se va de prácticas al extranjero, acogemos en Lleida a un estudiante en prácticas de otro país. Cuando llega, le ayudamos con el visado y el alojamiento.",
            "Nos encuentras en el despacho 3.06 de la calle de Jaume II, 71, en iaeste@udl.cat y en el 973 70 33 64.",
          ],
        },
        team: {
          heading: "El equipo",
          intro: "Las personas que llevan el comité este curso.",
        },
      },
      join: {
        hero: {
          heading: "Únete al comité",
          subheading:
            "Si estudias en la Universitat de Lleida, puedes formar parte de IAESTE Lleida. El trabajo se reparte entre todos y cada uno elige dónde ayudar.",
        },
        volunteer: {
          heading: "Qué harás",
          intro: "Estas son las tareas del comité. Puedes probar varias.",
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
        form: {
          heading: "Apúntate",
          intro: "Déjanos tus datos y alguien del comité te escribirá.",
        },
      },
    },
    en: {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          heading: "Internships abroad from Lleida",
          subheading:
            "We are the IAESTE local committee at the Universitat de Lleida. Student volunteers who find internships at Lleida companies for students from other countries and, in return, places abroad for UdL students.",
          primaryCta: joinLink("Join the committee"),
        },
        about: {
          heading: "For every student who leaves, we host one from abroad",
          intro:
            "This is how the exchange works in Lleida. Every internship the committee finds at a local company for a student from abroad opens a place in another country for a UdL student.",
          linkLabel: "Meet the committee",
        },
        cta: {
          heading: "Do you study at the UdL?",
          body: "Drop by office 3.06 at carrer de Jaume II, 71, or write to us and we will tell you how it works.",
          button: lleidaEmail("Write to us"),
        },
      },
      about: {
        hero: {
          heading: "About us",
          subheading:
            "The IAESTE local committee at the Universitat de Lleida.",
        },
        whoWeAre: {
          heading: "A committee of UdL students",
          body: [
            "IAESTE LC Lleida is the IAESTE local committee at the Universitat de Lleida. We are student volunteers.",
            "For every UdL student who goes abroad on an internship, we host an intern from another country in Lleida. When they arrive, we help them with their visa and housing.",
            "You can find us in office 3.06 at carrer de Jaume II, 71, at iaeste@udl.cat and on 973 70 33 64.",
          ],
        },
        team: {
          heading: "The team",
          intro: "The people running the committee this year.",
        },
      },
      join: {
        hero: {
          heading: "Join the committee",
          subheading:
            "If you study at the Universitat de Lleida, you can be part of IAESTE Lleida. The work is shared and everyone chooses where to help.",
        },
        volunteer: {
          heading: "What you will do",
          intro: "These are the committee's tasks. You can try several.",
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
        form: {
          heading: "Sign up",
          intro:
            "Leave your details and someone from the committee will write to you.",
        },
      },
    },
    ca: {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          heading: "Pràctiques a l'estranger des de Lleida",
          subheading:
            "Som el comitè local d'IAESTE a la Universitat de Lleida. Estudiants voluntaris que busquem pràctiques en empreses de Lleida per a estudiants d'altres països i, a canvi, places a fora per a estudiants de la UdL.",
          primaryCta: joinLink("Uneix-te al comitè"),
        },
        about: {
          heading: "Per cada estudiant que marxa, n'acollim un de fora",
          intro:
            "Així funciona l'intercanvi a Lleida. Cada pràctica que el comitè aconsegueix en una empresa d'aquí per a un estudiant estranger obre una plaça en un altre país per a un estudiant de la UdL.",
          linkLabel: "Coneix el comitè",
        },
        cta: {
          heading: "Estudies a la UdL?",
          body: "Passa pel despatx 3.06 del carrer de Jaume II, 71, o escriu-nos i t'expliquem com funciona.",
          button: lleidaEmail("Escriu-nos"),
        },
      },
      about: {
        hero: {
          heading: "Qui som",
          subheading: "El comitè local d'IAESTE a la Universitat de Lleida.",
        },
        whoWeAre: {
          heading: "Un comitè d'estudiants de la UdL",
          body: [
            "IAESTE LC Lleida és el comitè local d'IAESTE a la Universitat de Lleida. El formem estudiants voluntaris.",
            "Per cada estudiant de la UdL que marxa de pràctiques a l'estranger, acollim a Lleida un estudiant en pràctiques d'un altre país. Quan arriba, l'ajudem amb el visat i l'allotjament.",
            "Ens trobaràs al despatx 3.06 del carrer de Jaume II, 71, a iaeste@udl.cat i al 973 70 33 64.",
          ],
        },
        team: {
          heading: "L'equip",
          intro: "Les persones que porten el comitè aquest curs.",
        },
      },
      join: {
        hero: {
          heading: "Uneix-te al comitè",
          subheading:
            "Si estudies a la Universitat de Lleida, pots formar part d'IAESTE Lleida. La feina es reparteix entre tots i cadascú tria on vol donar un cop de mà.",
        },
        volunteer: {
          heading: "Què faràs",
          intro:
            "Aquestes són les tasques del comitè. En pots provar unes quantes.",
          items: [
            {
              title: "Empreses",
              description:
                "Busques empreses de Lleida que acullin un estudiant d'un altre país. Cadascuna que diu que sí és una plaça a fora per a algú de la UdL.",
            },
            {
              title: "Acollida",
              description:
                "Ajudes qui arriba a Lleida amb el visat i l'allotjament.",
            },
            {
              title: "Comunicació",
              description:
                "Portes les xarxes del comitè a Instagram, LinkedIn i TikTok i dones a conèixer IAESTE a la universitat.",
            },
          ],
        },
        form: {
          heading: "Apunta't",
          intro: "Deixa'ns les teves dades i algú del comitè t'escriurà.",
        },
      },
    },
  },
];
