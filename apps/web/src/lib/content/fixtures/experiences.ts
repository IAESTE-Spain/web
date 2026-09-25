import type { Experience, Locale } from "../types";
import type { LocalizedDoc } from "./helpers";
import { localizeDoc, p, rich } from "./helpers";

/**
 * Development fixtures: three first-person accounts from IAESTE Spain
 * volunteers. They describe volunteering with the association, not
 * internships abroad; internship stories come from the CMS.
 */
const PHOTO_CREDIT = "IAESTE España";

const fixtures: LocalizedDoc<Omit<Experience, "slug">>[] = [
  {
    id: "exp-irene",
    slugs: {
      es: "irene-de-voluntaria-a-secretaria-nacional",
      en: "irene-from-volunteer-to-national-secretary",
    },
    person: "Irene Delgado",
    committeeSlug: "zaragoza",
    city: "Zaragoza",
    photo: {
      es: {
        url: "/images/experience-irene.jpg",
        alt: "Retrato de Irene Delgado, Secretaria Nacional de IAESTE España",
        width: 600,
        height: 507,
        credit: PHOTO_CREDIT,
      },
      en: {
        url: "/images/experience-irene.jpg",
        alt: "Portrait of Irene Delgado, National Secretary of IAESTE Spain",
        width: 600,
        height: 507,
        credit: PHOTO_CREDIT,
      },
    },
    publishedAt: "2024-12-01",
    updatedAt: "2026-09-25",
    title: {
      es: "De voluntaria en Zaragoza a Secretaria Nacional",
      en: "From volunteer in Zaragoza to National Secretary",
    },
    role: {
      es: "Secretaria Nacional de IAESTE España",
      en: "National Secretary, IAESTE Spain",
    },
    quote: {
      es: "IAESTE me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo.",
      en: "IAESTE has given me the chance to get to know wonderful places and people around the world.",
    },
    excerpt: {
      es: "Siete años en IAESTE. Empezó como voluntaria en el comité local de Zaragoza y hoy coordina la asociación a nivel nacional.",
      en: "Seven years in IAESTE. She started as a volunteer in the Zaragoza local committee and now coordinates the association nationally.",
    },
    body: {
      es: rich(
        p(
          "Mi nombre es Irene Delgado y llevo siete años en IAESTE. Empecé como una voluntaria más en el comité local de Zaragoza y he ido creciendo en la asociación hasta ocupar el cargo de Secretaria Nacional.",
        ),
        p(
          "IAESTE me ha aportado gran parte de mis aptitudes profesionales y personales. Me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo, y todo eso ha enriquecido mi formación.",
        ),
        p(
          "Como Secretaria Nacional, mi trabajo se centra en la gestión y coordinación de la asociación a nivel nacional. Junto con la presidenta, Blanca Marquina, formamos la Secretaría General. Representamos a IAESTE España a nivel internacional y trabajamos día a día con el resto de países, con nuestros estudiantes y con empresas y universidades españolas para seguir creciendo.",
        ),
      ),
      en: rich(
        p(
          "My name is Irene Delgado and I have been in IAESTE for seven years. I started as one more volunteer in the Zaragoza local committee and grew within the association until I became National Secretary.",
        ),
        p(
          "IAESTE has given me much of my professional and personal skill set. It has let me get to know wonderful places and people around the world, and all of that has enriched my training.",
        ),
        p(
          "As National Secretary, my work is about managing and coordinating the association nationally. Together with the president, Blanca Marquina, we form the General Secretariat. We represent IAESTE Spain internationally and work day to day with the other countries, with our students, and with Spanish companies and universities so we can keep growing.",
        ),
      ),
    },
  },
  {
    id: "exp-blanca",
    slugs: {
      es: "blanca-presidenta-iaeste-espana",
      en: "blanca-president-iaeste-spain",
    },
    person: "Blanca Marquina",
    committeeSlug: "valencia",
    city: "Valencia",
    degree: "Ingeniería Industrial",
    homeUniversity: "Universitat Politècnica de València",
    photo: {
      es: {
        url: "/images/experience-blanca.jpg",
        alt: "Retrato de Blanca Marquina, Presidenta de IAESTE España",
        width: 547,
        height: 600,
        credit: PHOTO_CREDIT,
      },
      en: {
        url: "/images/experience-blanca.jpg",
        alt: "Portrait of Blanca Marquina, President of IAESTE Spain",
        width: 547,
        height: 600,
        credit: PHOTO_CREDIT,
      },
    },
    publishedAt: "2024-12-01",
    updatedAt: "2026-09-25",
    title: {
      es: "Una vía para crecer, dentro y fuera del trabajo",
      en: "A way to grow, at work and beyond",
    },
    role: {
      es: "Presidenta de IAESTE España",
      en: "President, IAESTE Spain",
    },
    quote: {
      es: "IAESTE cambia vidas.",
      en: "IAESTE changes lives.",
    },
    excerpt: {
      es: "Ingeniera industrial. Empezó como voluntaria en la Universitat Politècnica de València y hoy preside IAESTE España.",
      en: "An industrial engineer who started as a volunteer at the Universitat Politècnica de València and now chairs IAESTE Spain.",
    },
    body: {
      es: rich(
        p(
          "Soy Blanca, ingeniera industrial y presidenta de IAESTE España. Junto con mi compañera Irene formo parte de la Secretaría General.",
        ),
        p(
          "Para mí, IAESTE ha sido y es una vía para desarrollarme tanto personal como profesionalmente. Desde que empecé como voluntaria en la Universitat Politècnica de València he asumido multitud de funciones que me han acercado al mundo laboral y me han permitido desarrollar mis competencias transversales.",
        ),
        p(
          "Representar a IAESTE a nivel internacional me da la oportunidad de conocer personas, culturas y lugares increíbles que son clave en mi desarrollo profesional y personal. IAESTE cambia vidas.",
        ),
      ),
      en: rich(
        p(
          "I am Blanca, an industrial engineer and the president of IAESTE Spain. Together with my colleague Irene I am part of the General Secretariat.",
        ),
        p(
          "For me, IAESTE has been and still is a way to grow both personally and professionally. Since I started as a volunteer at the Universitat Politècnica de València I have taken on many roles that brought me closer to working life and let me build my transferable skills.",
        ),
        p(
          "Representing IAESTE internationally gives me the chance to meet incredible people, cultures and places that are key to my professional and personal development. IAESTE changes lives.",
        ),
      ),
    },
  },
  {
    id: "exp-valencia-delegate",
    slugs: {
      es: "delegado-comunitat-valenciana",
      en: "delegate-valencian-community",
    },
    person: {
      es: "Delegado en la Comunitat Valenciana",
      en: "Delegate, Valencian Community",
    },
    committeeSlug: "valencia",
    city: "Valencia",
    homeUniversity: "Universitat Politècnica de València",
    photo: {
      es: {
        url: "/images/experience-valencia-delegate.jpg",
        alt: "Retrato del delegado de IAESTE en la Comunitat Valenciana",
        width: 600,
        height: 600,
        credit: PHOTO_CREDIT,
      },
      en: {
        url: "/images/experience-valencia-delegate.jpg",
        alt: "Portrait of the IAESTE delegate for the Valencian Community",
        width: 600,
        height: 600,
        credit: PHOTO_CREDIT,
      },
    },
    publishedAt: "2024-12-01",
    updatedAt: "2026-09-25",
    title: {
      es: "Una decisión en segundo de carrera",
      en: "A decision in my second year",
    },
    role: {
      es: "Empezó como delegado de escuela en la UPV",
      en: "Started as a school delegate at UPV",
    },
    quote: {
      es: "IAESTE te marca en la vida.",
      en: "IAESTE leaves its mark on your life.",
    },
    excerpt: {
      es: "Empezó como delegado de su escuela en la UPV y hoy representa a IAESTE en toda la Comunitat Valenciana.",
      en: "He began as his school's delegate at UPV and now represents IAESTE across the Valencian Community.",
    },
    body: {
      es: rich(
        p(
          "Mi recorrido en IAESTE comenzó en segundo de carrera, como delegado de mi escuela en la Universitat Politècnica de València. Esa decisión me cambió la vida. Hoy tengo el honor de ser el delegado de IAESTE en la Comunitat Valenciana.",
        ),
        p(
          "IAESTE ofrece una experiencia única. Te permite sumergirte al cien por cien en otra cultura. He hecho amigos de todo el mundo y he construido conexiones profesionales aquí, en la Comunitat Valenciana.",
        ),
        p(
          "La influencia de IAESTE es tan profunda que mis compañeros en Valencia suelen decir que IAESTE te marca en la vida. No subestimes el impacto que puede tener en la tuya.",
        ),
      ),
      en: rich(
        p(
          "My time in IAESTE began in my second year, as my school's delegate at the Universitat Politècnica de València. That decision changed my life. Today I have the honour of being IAESTE's delegate for the Valencian Community.",
        ),
        p(
          "IAESTE is a one-of-a-kind experience. It lets you immerse yourself fully in another culture. I have made friends from all over the world and built professional connections here in the Valencian Community.",
        ),
        p(
          "IAESTE's influence runs so deep that my colleagues in Valencia often say IAESTE leaves its mark on your life. Do not underestimate the impact it can have on yours.",
        ),
      ),
    },
  },
];

export function experiencesFor(locale: Locale): Experience[] {
  return fixtures.map((fixture) => {
    const doc = localizeDoc(fixture, locale);
    return { ...doc, slug: doc.slugs[locale] };
  });
}
