/**
 * First-person accounts published on the old iaeste.es "Experiencias" page
 * (https://iaeste.es/experiencias/ and /en/experiencias/, checked
 * 2026-09-25), lightly condensed. They are about volunteering with IAESTE
 * Spain, not internships abroad, and the roles date from late 2024.
 *
 * They were public on the old site, but that is not consent for this one.
 * The seed saves them as drafts with the consent box unticked, and the
 * collection refuses to publish them until someone confirms in writing that
 * each person agrees.
 *
 * The photos are the ones the old site published with each text; see
 * `apps/web/public/images/SOURCES.md`.
 */
export interface ExperienceSeed {
  studentName: string;
  committeeSlug: string;
  homeUniversity?: string;
  photo: { filename: string; alt: string };
  degree?: { es: string; en: string };
  title: { es: string; en: string };
  slug: { es: string; en: string };
  quote: { es: string; en: string };
  body: { es: string[]; en: string[] };
}

export const experiences: ExperienceSeed[] = [
  {
    studentName: "Irene Delgado",
    committeeSlug: "zaragoza",
    photo: {
      filename: "experience-irene.jpg",
      alt: "Retrato de Irene Delgado",
    },
    title: {
      es: "De voluntaria en Zaragoza a Secretaria Nacional",
      en: "From volunteer in Zaragoza to National Secretary",
    },
    slug: {
      es: "irene-de-voluntaria-a-secretaria-nacional",
      en: "irene-from-volunteer-to-national-secretary",
    },
    quote: {
      es: "IAESTE me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo.",
      en: "IAESTE gave me the chance to meet wonderful places and people around the world.",
    },
    body: {
      es: [
        "Llevo participando en IAESTE desde hace siete años. Empecé como una voluntaria más en el comité local de Zaragoza y he ido creciendo en la asociación hasta ocupar el cargo de Secretaria Nacional.",
        "IAESTE me ha aportado gran parte de mis aptitudes profesionales y personales, y me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo.",
        "Como Secretaria Nacional, mi trabajo se centra en la gestión y coordinación de la asociación en España. Junto con la presidenta formamos la Secretaría General: representamos a IAESTE España a nivel internacional y trabajamos cada día con el resto de países, con nuestros estudiantes y con empresas y universidades españolas para seguir creciendo.",
      ],
      en: [
        "I have been part of IAESTE for seven years. I started as one more volunteer in the Zaragoza local committee and grew within the association until I became National Secretary.",
        "IAESTE has given me much of my professional and personal skill set, and the chance to meet wonderful places and people around the world.",
        "As National Secretary I manage and coordinate the association in Spain. Together with the president we form the General Secretariat: we represent IAESTE Spain internationally and work every day with other countries, our students, and Spanish companies and universities so we can keep growing.",
      ],
    },
  },
  {
    studentName: "Blanca Marquina",
    committeeSlug: "valencia",
    homeUniversity: "Universitat Politècnica de València",
    photo: {
      filename: "experience-blanca.jpg",
      alt: "Retrato de Blanca Marquina",
    },
    degree: { es: "Ingeniería Industrial", en: "Industrial Engineering" },
    title: {
      es: "Una vía para crecer, dentro y fuera del trabajo",
      en: "A way to grow, at work and beyond",
    },
    slug: {
      es: "blanca-presidenta-iaeste-espana",
      en: "blanca-president-iaeste-spain",
    },
    quote: {
      es: "Representar a IAESTE me da la oportunidad de conocer personas, culturas y lugares increíbles.",
      en: "Representing IAESTE lets me meet incredible people, cultures and places.",
    },
    body: {
      es: [
        "Soy ingeniera industrial y presidenta de IAESTE España. Para mí, IAESTE ha sido y es una vía para desarrollarme tanto personal como profesionalmente.",
        "Desde que empecé como voluntaria en la Universitat Politècnica de València he asumido muchas funciones que me han acercado al mundo laboral y me han permitido desarrollar competencias transversales.",
        "Representar a IAESTE a nivel internacional me da la oportunidad de conocer personas, culturas y lugares increíbles que son clave en mi desarrollo.",
      ],
      en: [
        "I am an industrial engineer and the president of IAESTE Spain. IAESTE has been, and still is, a way for me to grow both personally and professionally.",
        "Since I started as a volunteer at the Universitat Politècnica de València I have taken on many roles that brought me closer to working life and built my transferable skills.",
        "Representing IAESTE internationally lets me meet incredible people, cultures and places that shape my development.",
      ],
    },
  },
  {
    // The old site published this text and photo without a name.
    studentName: "Delegado en la Comunitat Valenciana",
    committeeSlug: "valencia",
    homeUniversity: "Universitat Politècnica de València",
    photo: {
      filename: "experience-valencia-delegate.jpg",
      alt: "Retrato del delegado de IAESTE en la Comunitat Valenciana",
    },
    title: {
      es: "Una decisión en segundo de carrera",
      en: "A decision in my second year",
    },
    slug: {
      es: "delegado-comunitat-valenciana",
      en: "delegate-valencian-community",
    },
    quote: {
      es: "He hecho amigos de todo el mundo y he construido conexiones profesionales en Valencia.",
      en: "I have made friends from all over the world and built professional connections in Valencia.",
    },
    body: {
      es: [
        "Mi recorrido en IAESTE comenzó en segundo de carrera, como delegado de mi escuela en la Universitat Politècnica de València. Esa decisión me cambió la vida. Hoy soy el delegado de IAESTE en la Comunitat Valenciana.",
        "IAESTE te permite sumergirte al cien por cien en otra cultura. He hecho amigos de todo el mundo y he construido conexiones profesionales aquí, en Valencia.",
      ],
      en: [
        "My time with IAESTE began in my second year, as my school's delegate at the Universitat Politècnica de València. That decision changed my life. Today I am IAESTE's delegate for the Valencian Community.",
        "IAESTE lets you immerse yourself fully in another culture. I have made friends from all over the world and built professional connections here in Valencia.",
      ],
    },
  },
];
