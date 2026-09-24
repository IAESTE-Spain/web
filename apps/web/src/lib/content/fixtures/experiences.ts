import type { Experience, Locale } from "../types";
import type { LocalizedDoc } from "./helpers";
import { localizeDoc, p, rich } from "./helpers";

/**
 * Development fixtures. These three first-person accounts were published on
 * the previous iaeste.es "Experiencias" page, lightly condensed. They describe
 * volunteering with IAESTE Spain, not internships abroad; internship stories
 * come from the CMS.
 */
const SOURCE = {
  name: "iaeste.es",
  url: "https://iaeste.es/experiencias/",
};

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
    updatedAt: "2026-09-24",
    source: SOURCE,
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
      en: "IAESTE gave me the chance to meet wonderful places and people around the world.",
    },
    excerpt: {
      es: "Siete años en IAESTE: empezó como voluntaria en el comité local de Zaragoza y hoy coordina la asociación a nivel nacional.",
      en: "Seven years with IAESTE: she started as a volunteer in the Zaragoza local committee and now coordinates the association nationally.",
    },
    body: {
      es: rich(
        p(
          "Llevo participando en IAESTE desde hace siete años. Empecé como una voluntaria más en el comité local de Zaragoza y he ido creciendo en la asociación hasta ocupar el cargo de Secretaria Nacional.",
        ),
        p(
          "IAESTE me ha aportado gran parte de mis aptitudes profesionales y personales, y me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo.",
        ),
        p(
          "Como Secretaria Nacional, mi trabajo se centra en la gestión y coordinación de la asociación en España. Junto con la presidenta formamos la Secretaría General: representamos a IAESTE España a nivel internacional y trabajamos cada día con el resto de países, con nuestros estudiantes y con empresas y universidades españolas para seguir creciendo.",
        ),
      ),
      en: rich(
        p(
          "I have been part of IAESTE for seven years. I started as one more volunteer in the Zaragoza local committee and grew within the association until I became National Secretary.",
        ),
        p(
          "IAESTE has given me much of my professional and personal skill set, and the chance to meet wonderful places and people around the world.",
        ),
        p(
          "As National Secretary I manage and coordinate the association in Spain. Together with the president we form the General Secretariat: we represent IAESTE Spain internationally and work every day with other countries, our students, and Spanish companies and universities so we can keep growing.",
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
    updatedAt: "2026-09-24",
    source: SOURCE,
    title: {
      es: "Una vía para crecer, dentro y fuera del trabajo",
      en: "A way to grow, at work and beyond",
    },
    role: {
      es: "Presidenta de IAESTE España",
      en: "President, IAESTE Spain",
    },
    quote: {
      es: "Representar a IAESTE me da la oportunidad de conocer personas, culturas y lugares increíbles.",
      en: "Representing IAESTE lets me meet incredible people, cultures and places.",
    },
    excerpt: {
      es: "Ingeniera industrial. Empezó como voluntaria en la Universitat Politècnica de València y hoy preside IAESTE España.",
      en: "An industrial engineer who started as a volunteer at the Universitat Politècnica de València and now chairs IAESTE Spain.",
    },
    body: {
      es: rich(
        p(
          "Soy ingeniera industrial y presidenta de IAESTE España. Para mí, IAESTE ha sido y es una vía para desarrollarme tanto personal como profesionalmente.",
        ),
        p(
          "Desde que empecé como voluntaria en la Universitat Politècnica de València he asumido muchas funciones que me han acercado al mundo laboral y me han permitido desarrollar competencias transversales.",
        ),
        p(
          "Representar a IAESTE a nivel internacional me da la oportunidad de conocer personas, culturas y lugares increíbles que son clave en mi desarrollo.",
        ),
      ),
      en: rich(
        p(
          "I am an industrial engineer and the president of IAESTE Spain. IAESTE has been, and still is, a way for me to grow both personally and professionally.",
        ),
        p(
          "Since I started as a volunteer at the Universitat Politècnica de València I have taken on many roles that brought me closer to working life and built my transferable skills.",
        ),
        p(
          "Representing IAESTE internationally lets me meet incredible people, cultures and places that shape my development.",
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
    updatedAt: "2026-09-24",
    source: SOURCE,
    title: {
      es: "Una decisión en segundo de carrera",
      en: "A decision in my second year",
    },
    role: {
      es: "Empezó como delegado de escuela en la UPV",
      en: "Started as a school delegate at UPV",
    },
    quote: {
      es: "He hecho amigos de todo el mundo y he construido conexiones profesionales en Valencia.",
      en: "I have made friends from all over the world and built professional connections in Valencia.",
    },
    excerpt: {
      es: "Empezó como delegado de su escuela en la UPV y hoy representa a IAESTE en toda la Comunitat Valenciana.",
      en: "He began as his school's delegate at UPV and now represents IAESTE across the Valencian Community.",
    },
    body: {
      es: rich(
        p(
          "Mi recorrido en IAESTE comenzó en segundo de carrera, como delegado de mi escuela en la Universitat Politècnica de València. Esa decisión me cambió la vida. Hoy soy el delegado de IAESTE en la Comunitat Valenciana.",
        ),
        p(
          "IAESTE te permite sumergirte al cien por cien en otra cultura. He hecho amigos de todo el mundo y he construido conexiones profesionales aquí, en Valencia.",
        ),
      ),
      en: rich(
        p(
          "My time with IAESTE began in my second year, as my school's delegate at the Universitat Politècnica de València. That decision changed my life. Today I am IAESTE's delegate for the Valencian Community.",
        ),
        p(
          "IAESTE lets you immerse yourself fully in another culture. I have made friends from all over the world and built professional connections here in Valencia.",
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
