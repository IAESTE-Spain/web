import type { ImageKey } from "../media";

interface Localized<T> {
  es: T;
  en: T;
  ca: T;
}

/** An event a local committee organises, shown on the committee's site. */
export interface CommitteeEventSeed {
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  /** ISO date with the Spanish offset of that day. */
  startsAt: string;
  /** Cover, one of the committee's own photos. */
  photo: ImageKey;
  city: string;
  title: Localized<string>;
  slug: Localized<string>;
  excerpt: Localized<string>;
  /** Room and building. */
  place: Localized<string>;
  /** One string per paragraph. */
  body: Localized<string[]>;
}

const assemblyBody: Localized<string[]> = {
  es: [
    "Convocamos a todos los miembros de IAESTE Lleida a la asamblea general ordinaria del curso.",
    "Es el momento de volver a vernos, compartir ideas, hablar del futuro de la asociación y tomar juntos las decisiones importantes. Tu voz cuenta desde el primer día.",
  ],
  en: [
    "We invite every member of IAESTE Lleida to this year's ordinary general assembly.",
    "It is a time to catch up, share ideas, talk about the association's future and take the big decisions together. Your voice counts from day one.",
  ],
  ca: [
    "Convoquem tots els membres d'IAESTE Lleida a l'assemblea general ordinària del curs.",
    "És el moment de retrobar-nos, compartir idees, parlar del futur de l'associació i prendre plegats les decisions importants. La teva veu compta des del primer dia.",
  ],
};

const assemblyExcerpt: Localized<string> = {
  es: "La asamblea general ordinaria del comité. Nos juntamos para hablar del futuro de la asociación y tomar juntos las decisiones del curso.",
  en: "The committee's ordinary general assembly. We get together to talk about the association's future and take the year's decisions together.",
  ca: "L'assemblea general ordinària del comitè. Ens trobem per parlar del futur de l'associació i prendre plegats les decisions del curs.",
};

/** Lleida's events, from the committee's Instagram account. */
export const committeeEvents: CommitteeEventSeed[] = [
  {
    committeeSlug: "lleida",
    startsAt: "2025-11-14T19:00:00+01:00",
    photo: "lleidaAssembly",
    city: "Lleida",
    title: {
      es: "Asamblea general de IAESTE Lleida 2025",
      en: "IAESTE Lleida general assembly 2025",
      ca: "Assemblea general d'IAESTE Lleida 2025",
    },
    slug: {
      es: "asamblea-general-iaeste-lleida-2025",
      en: "iaeste-lleida-general-assembly-2025",
      ca: "assemblea-general-iaeste-lleida-2025",
    },
    excerpt: assemblyExcerpt,
    place: {
      es: "Sala Polivalent 2.01, campus de Cappont",
      en: "Sala Polivalent 2.01, Cappont campus",
      ca: "Sala Polivalent 2.01, campus de Cappont",
    },
    body: assemblyBody,
  },
  {
    committeeSlug: "lleida",
    startsAt: "2026-10-01T13:00:00+02:00",
    photo: "lleidaAssemblyDinner",
    city: "Lleida",
    title: {
      es: "Sesión informativa en la EPS",
      en: "Information session at the EPS",
      ca: "Sessió informativa a l'EPS",
    },
    slug: {
      es: "sesion-informativa-eps-2026",
      en: "information-session-eps-2026",
      ca: "sessio-informativa-eps-2026",
    },
    excerpt: {
      es: "Bienvenida a los nuevos miembros y a quien quiera saber de qué va IAESTE. Contamos cómo funciona y resolvemos dudas. Después, un aperitivo.",
      en: "A welcome for new members and anyone curious about IAESTE. We explain how it works and answer questions. Snacks afterwards.",
      ca: "Benvinguda als nous membres i a qui vulgui saber de què va IAESTE. Expliquem com funciona i resolem dubtes. Després, un aperitiu.",
    },
    place: {
      es: "Aula 0.02, Escola Politècnica Superior",
      en: "Room 0.02, Escola Politècnica Superior",
      ca: "Aula 0.02, Escola Politècnica Superior",
    },
    body: {
      es: [
        "Una reunión de bienvenida para quien acaba de entrar en el comité y para cualquiera que quiera saber de qué va IAESTE. Explicamos cómo funciona la organización, qué hace el comité y cómo puedes participar.",
        "Está abierta a todo el mundo, aunque no te hayas inscrito. Al acabar la presentación hay un pequeño aperitivo.",
      ],
      en: [
        "A welcome meeting for people who have just joined the committee and for anyone who wants to know what IAESTE is about. We explain how the organisation works, what the committee does and how you can take part.",
        "It is open to everyone, even if you have not signed up. There are snacks after the presentation.",
      ],
      ca: [
        "Una reunió de benvinguda per a qui acaba d'entrar al comitè i per a qualsevol que vulgui saber de què va IAESTE. Expliquem com funciona l'organització, què fa el comitè i com hi pots participar.",
        "És oberta a tothom, encara que no t'hagis inscrit. En acabar la presentació hi ha un petit aperitiu.",
      ],
    },
  },
  {
    committeeSlug: "lleida",
    startsAt: "2026-10-07T19:00:00+02:00",
    photo: "lleidaAssembly",
    city: "Lleida",
    title: {
      es: "Asamblea general de IAESTE Lleida 2026",
      en: "IAESTE Lleida general assembly 2026",
      ca: "Assemblea general d'IAESTE Lleida 2026",
    },
    slug: {
      es: "asamblea-general-iaeste-lleida-2026",
      en: "iaeste-lleida-general-assembly-2026",
      ca: "assemblea-general-iaeste-lleida-2026",
    },
    excerpt: assemblyExcerpt,
    place: {
      es: "Sala Polivalent 2.08, campus de Cappont",
      en: "Sala Polivalent 2.08, Cappont campus",
      ca: "Sala Polivalent 2.08, campus de Cappont",
    },
    body: assemblyBody,
  },
];
