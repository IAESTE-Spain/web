/**
 * First-person accounts from IAESTE Spain volunteers. They describe
 * volunteering with the association, not internships abroad, and the roles
 * date from late 2024.
 *
 * The seed saves them as drafts with the consent box unticked, and the
 * collection refuses to publish them until someone confirms in writing that
 * each person agrees to their name, photo and text being published.
 *
 * The photos are the ones each person published with their text; see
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
      en: "IAESTE has given me the chance to get to know wonderful places and people around the world.",
    },
    body: {
      es: [
        "Mi nombre es Irene Delgado y llevo siete años en IAESTE. Empecé como una voluntaria más en el comité local de Zaragoza y he ido creciendo en la asociación hasta ocupar el cargo de Secretaria Nacional.",
        "IAESTE me ha aportado gran parte de mis aptitudes profesionales y personales. Me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo, y todo eso ha enriquecido mi formación.",
        "Como Secretaria Nacional, mi trabajo se centra en la gestión y coordinación de la asociación a nivel nacional. Junto con la presidenta, Blanca Marquina, formamos la Secretaría General. Representamos a IAESTE España a nivel internacional y trabajamos día a día con el resto de países, con nuestros estudiantes y con empresas y universidades españolas para seguir creciendo.",
      ],
      en: [
        "My name is Irene Delgado and I have been in IAESTE for seven years. I started as one more volunteer in the Zaragoza local committee and grew within the association until I became National Secretary.",
        "IAESTE has given me much of my professional and personal skill set. It has let me get to know wonderful places and people around the world, and all of that has enriched my training.",
        "As National Secretary, my work is about managing and coordinating the association nationally. Together with the president, Blanca Marquina, we form the General Secretariat. We represent IAESTE Spain internationally and work day to day with the other countries, with our students, and with Spanish companies and universities so we can keep growing.",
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
      es: "IAESTE cambia vidas.",
      en: "IAESTE changes lives.",
    },
    body: {
      es: [
        "Soy Blanca, ingeniera industrial y presidenta de IAESTE España. Junto con mi compañera Irene formo parte de la Secretaría General.",
        "Para mí, IAESTE ha sido y es una vía para desarrollarme tanto personal como profesionalmente. Desde que empecé como voluntaria en la Universitat Politècnica de València he asumido multitud de funciones que me han acercado al mundo laboral y me han permitido desarrollar mis competencias transversales.",
        "Representar a IAESTE a nivel internacional me da la oportunidad de conocer personas, culturas y lugares increíbles que son clave en mi desarrollo profesional y personal. IAESTE cambia vidas.",
      ],
      en: [
        "I am Blanca, an industrial engineer and the president of IAESTE Spain. Together with my colleague Irene I am part of the General Secretariat.",
        "For me, IAESTE has been and still is a way to grow both personally and professionally. Since I started as a volunteer at the Universitat Politècnica de València I have taken on many roles that brought me closer to working life and let me build my transferable skills.",
        "Representing IAESTE internationally gives me the chance to meet incredible people, cultures and places that are key to my professional and personal development. IAESTE changes lives.",
      ],
    },
  },
  {
    // Published without a name; the photo and the text are the delegate's own.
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
      es: "IAESTE te marca en la vida.",
      en: "IAESTE leaves its mark on your life.",
    },
    body: {
      es: [
        "Mi recorrido en IAESTE comenzó en segundo de carrera, como delegado de mi escuela en la Universitat Politècnica de València. Esa decisión me cambió la vida. Hoy tengo el honor de ser el delegado de IAESTE en la Comunitat Valenciana.",
        "IAESTE ofrece una experiencia única. Te permite sumergirte al cien por cien en otra cultura. He hecho amigos de todo el mundo y he construido conexiones profesionales aquí, en la Comunitat Valenciana.",
        "La influencia de IAESTE es tan profunda que mis compañeros en Valencia suelen decir que IAESTE te marca en la vida. No subestimes el impacto que puede tener en la tuya.",
      ],
      en: [
        "My time in IAESTE began in my second year, as my school's delegate at the Universitat Politècnica de València. That decision changed my life. Today I have the honour of being IAESTE's delegate for the Valencian Community.",
        "IAESTE is a one-of-a-kind experience. It lets you immerse yourself fully in another culture. I have made friends from all over the world and built professional connections here in the Valencian Community.",
        "IAESTE's influence runs so deep that my colleagues in Valencia often say IAESTE leaves its mark on your life. Do not underestimate the impact it can have on yours.",
      ],
    },
  },
];
