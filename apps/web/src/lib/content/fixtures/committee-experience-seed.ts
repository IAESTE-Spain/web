import type { Locale } from "../types";
import type { ExperienceSeed } from "./experience-seed";

/** A testimonial a local committee published itself, shown on its site. */
export type CommitteeExperienceSeed = Omit<
  ExperienceSeed,
  "committeeSlug" | "photo"
> & {
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  photo: {
    filename: string;
    width: number;
    height: number;
    alt: Record<Locale, string>;
  };
  hostCompany?: string;
  publishedAt: string;
  /** Also listed on iaeste.es. */
  alsoOnNational: boolean;
};

/**
 * The hosting company's words from Lleida's page for companies, where the
 * committee published them with the CEO's name and photo.
 */
export const committeeExperiences: CommitteeExperienceSeed[] = [
  {
    committeeSlug: "lleida",
    studentName: "Joan Cabós",
    hostCompany: "Factory Data",
    publishedAt: "2026-10-08T09:00:00.000Z",
    alsoOnNational: false,
    photo: {
      filename: "lleida-joan-cabos.jpg",
      width: 800,
      height: 800,
      alt: {
        es: "Joan Cabós, CEO de Factory Data",
        en: "Joan Cabós, CEO of Factory Data",
        ca: "Joan Cabós, CEO de Factory Data",
      },
    },
    role: {
      es: "CEO de Factory Data, empresa que acogió a un estudiante de IAESTE",
      en: "CEO of Factory Data, which hosted an IAESTE intern",
      ca: "CEO de Factory Data, empresa que va acollir un estudiant d'IAESTE",
    },
    title: {
      es: "Las prácticas de Jonathan en Factory Data",
      en: "Jonathan's internship at Factory Data",
      ca: "Les pràctiques d'en Jonathan a Factory Data",
    },
    slug: {
      es: "practicas-de-jonathan-en-factory-data",
      en: "jonathans-internship-at-factory-data",
      ca: "practiques-den-jonathan-a-factory-data",
    },
    quote: {
      es: "Trabajó de forma independiente, resolvió problemas con creatividad y se integró perfectamente en el equipo.",
      en: "He worked independently, solved problems creatively, and integrated perfectly with the team.",
      ca: "Va treballar de manera independent, va resoldre problemes amb creativitat i es va integrar perfectament a l'equip.",
    },
    excerpt: {
      es: "En el verano de 2021 Factory Data acogió a Jonathan Gruss, estudiante de IAESTE, en un proyecto de análisis de la demanda con Apache Spark.",
      en: "In summer 2021 Factory Data hosted Jonathan Gruss, an IAESTE intern, on a demand-analysis project with Apache Spark.",
      ca: "L'estiu del 2021 Factory Data va acollir en Jonathan Gruss, estudiant d'IAESTE, en un projecte d'anàlisi de demanda amb Apache Spark.",
    },
    body: {
      es: [
        "En el verano de 2021 Factory Data acogió en prácticas a Jonathan Gruss, un estudiante que llegó con IAESTE. Trabajó en un proyecto de análisis de la demanda con Apache Spark.",
        "Joan Cabós, CEO de la empresa: «Excelente experiencia con Jonathan Gruss durante sus prácticas IAESTE en el verano de 2021. Contribuyó a un proyecto de análisis de demanda utilizando Apache Spark, trabajó de forma independiente, resolvió problemas con creatividad y se integró perfectamente en el equipo. Le recomendamos encarecidamente.»",
      ],
      en: [
        "In summer 2021 Factory Data hosted Jonathan Gruss, a student who came with IAESTE. He worked on a demand-analysis project with Apache Spark.",
        'Joan Cabós, the company\'s CEO: "Excellent experience with Jonathan Gruss during his IAESTE internship in summer 2021. He contributed to a demand-analysis project using Apache Spark, worked independently, solved problems creatively, and integrated perfectly with the team. We highly recommend him."',
      ],
      ca: [
        "L'estiu del 2021 Factory Data va acollir en pràctiques en Jonathan Gruss, un estudiant que va arribar amb IAESTE. Va treballar en un projecte d'anàlisi de demanda amb Apache Spark.",
        "Joan Cabós, CEO de l'empresa: «Excel·lent experiència amb en Jonathan Gruss durant les seves pràctiques IAESTE l'estiu del 2021. Va contribuir a un projecte d'anàlisi de demanda utilitzant Apache Spark, va treballar de manera independent, va resoldre problemes amb creativitat i es va integrar perfectament a l'equip. El recomanem encaridament.»",
      ],
    },
  },
];
