/**
 * First-person accounts from six IAESTE Spain volunteers, as published on
 * the old iaeste.es with their photos. They describe volunteering with the
 * association, not internships abroad, and were written in late 2024.
 *
 * Titles held at the time are not stated as current: offices change hands
 * every year. The seed publishes them with the consent box ticked because
 * each person put the same text and photo on the previous site.
 *
 * The photos are the ones each person published with their text; see
 * `apps/web/public/images/SOURCES.md`.
 */
export interface ExperienceSeed {
  /** Name as it appears on the card. First names come from the photo files. */
  studentName: string;
  /** Only when the person names their committee. */
  committeeSlug?: string;
  city?: string;
  homeUniversity?: string;
  featured?: boolean;
  photo: { filename: string; alt: string };
  degree?: { es: string; en: string };
  /** Shown under the name; what the person did in IAESTE. */
  role: { es: string; en: string };
  title: { es: string; en: string };
  slug: { es: string; en: string };
  quote: { es: string; en: string };
  /** Listing summary and search description. */
  excerpt: { es: string; en: string };
  body: { es: string[]; en: string[] };
}

export const experiences: ExperienceSeed[] = [
  {
    studentName: "Irene Delgado",
    committeeSlug: "zaragoza",
    city: "Zaragoza",
    featured: true,
    photo: {
      filename: "experience-irene.jpg",
      alt: "Retrato de Irene Delgado",
    },
    role: {
      es: "De voluntaria en Zaragoza a Secretaria Nacional",
      en: "From volunteer in Zaragoza to National Secretary",
    },
    title: { es: "Siete años en IAESTE", en: "Seven years in IAESTE" },
    slug: {
      es: "irene-siete-anos-en-iaeste",
      en: "irene-seven-years-in-iaeste",
    },
    quote: {
      es: "IAESTE me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo.",
      en: "IAESTE has given me the chance to get to know wonderful places and people around the world.",
    },
    excerpt: {
      es: "Empezó como una voluntaria más en el comité local de Zaragoza y llegó a coordinar la asociación a nivel nacional desde la Secretaría General.",
      en: "She started as one more volunteer in the Zaragoza local committee and went on to coordinate the association nationally from the General Secretariat.",
    },
    body: {
      es: [
        "Me llamo Irene Delgado y llevo siete años en IAESTE. Empecé como una voluntaria más en el comité local de Zaragoza y he ido creciendo en la asociación hasta llegar a Secretaria Nacional.",
        "IAESTE me ha dado gran parte de mis aptitudes profesionales y personales, y la oportunidad de conocer lugares y personas maravillosas alrededor del mundo. Todo eso ha enriquecido mi formación.",
        "Como Secretaria Nacional, mi trabajo ha sido la gestión y la coordinación de la asociación a nivel nacional, desde la Secretaría General. Es el equipo que representa a IAESTE España ante el resto de países y que trabaja día a día con nuestros estudiantes, con las empresas y con las universidades españolas para seguir creciendo.",
      ],
      en: [
        "My name is Irene Delgado and I have been in IAESTE for seven years. I started as one more volunteer in the Zaragoza local committee and grew within the association until I became National Secretary.",
        "IAESTE has given me much of my professional and personal skill set, and the chance to get to know wonderful places and people around the world. All of that has enriched my training.",
        "As National Secretary, my work has been managing and coordinating the association nationally, from the General Secretariat. It is the team that represents IAESTE Spain to the other countries and works day to day with our students, with companies and with Spanish universities so we can keep growing.",
      ],
    },
  },
  {
    studentName: "Poyatos",
    photo: { filename: "experience-poyatos.jpg", alt: "Retrato de Poyatos" },
    role: {
      es: "Coordinadora de Marketing de IAESTE España",
      en: "Marketing Coordinator, IAESTE Spain",
    },
    title: {
      es: "Marketing en mi comité y a nivel nacional",
      en: "Marketing in my committee and nationally",
    },
    slug: {
      es: "poyatos-marketing-en-iaeste",
      en: "poyatos-marketing-in-iaeste",
    },
    quote: {
      es: "Gracias a IAESTE he conseguido unas prácticas y amistades para toda la vida.",
      en: "Thanks to IAESTE I have found an internship and friendships for life.",
    },
    excerpt: {
      es: "Lleva las redes sociales de IAESTE España y el equipo de marketing de su comité local. Documentación, equipos y unas prácticas por el camino.",
      en: "She runs IAESTE Spain's social media and her local committee's marketing team. Paperwork, teams and an internship along the way.",
    },
    body: {
      es: [
        "Soy la Coordinadora de Marketing de IAESTE España y llevo las redes sociales a nivel nacional. En mi comité local me encargo también del equipo de marketing.",
        "El trabajo me ha dado habilidades que no se aprenden en clase, como gestionar documentación y organizar un equipo. Cada campaña hay que contar qué es IAESTE, cuándo abren los plazos y qué hacemos en los comités, y hacerlo de forma que llegue a los estudiantes.",
        "Gracias a IAESTE he conseguido unas prácticas y amistades para toda la vida.",
      ],
      en: [
        "I am IAESTE Spain's Marketing Coordinator and I run our social media nationally. In my local committee I also look after the marketing team.",
        "The work has given me skills you do not learn in class, like managing paperwork and organising a team. Every campaign we have to explain what IAESTE is, when the deadlines open and what the committees do, in a way that reaches students.",
        "Thanks to IAESTE I have found an internship and friendships for life.",
      ],
    },
  },
  {
    studentName: "Javi",
    photo: { filename: "experience-javi.jpg", alt: "Retrato de Javi" },
    role: { es: "Voluntario de IAESTE España", en: "IAESTE Spain volunteer" },
    title: {
      es: "Aprender a llevar la voz del grupo",
      en: "Learning to carry the group's voice",
    },
    slug: { es: "javi-la-voz-del-grupo", en: "javi-the-groups-voice" },
    quote: {
      es: "Hay veces en las que uno solo no es capaz de ver lo que otros llevan sabiendo años.",
      en: "There are times when, on your own, you cannot see what others have known for years.",
    },
    excerpt: {
      es: "Debatir, opinar y aprender a defender la opinión del conjunto. Y la CoCon, un encuentro que todo el que lo vive quiere repetir.",
      en: "Debating, giving your view and learning to speak for the group. And CoCon, a gathering everyone who has been wants to repeat.",
    },
    body: {
      es: [
        "Debatir, opinar y compartir puntos de vista. Sobre todo, aprender a llevar la opinión del conjunto de modo que pueda ser escuchada. Eso es lo que me ha dado IAESTE.",
        "Y la CoCon, claro. Un encuentro que todo el que lo vive quiere repetir.",
        "Entrar en el entorno internacional de IAESTE es una gran oportunidad de observar el mundo desde otras perspectivas. Hay veces en las que uno solo no es capaz de ver lo que otros llevan sabiendo años.",
      ],
      en: [
        "Debating, giving your view and sharing points of view. Above all, learning to carry the group's opinion so that it gets heard. That is what IAESTE has given me.",
        "And CoCon, of course. A gathering that everyone who has been wants to repeat.",
        "Stepping into IAESTE's international environment is a great chance to look at the world from other perspectives. There are times when, on your own, you cannot see what others have known for years.",
      ],
    },
  },
  {
    studentName: "Naty",
    featured: true,
    photo: { filename: "experience-naty.jpg", alt: "Retrato de Naty" },
    role: { es: "Voluntaria de IAESTE España", en: "IAESTE Spain volunteer" },
    title: {
      es: "Grupos de trabajo, empresas y redes",
      en: "Working groups, companies and social media",
    },
    slug: {
      es: "naty-grupos-de-trabajo",
      en: "naty-working-groups",
    },
    quote: {
      es: "Participar en los grupos de trabajo es una gran oportunidad de desarrollo personal.",
      en: "Taking part in the working groups is a great chance to grow as a person.",
    },
    excerpt: {
      es: "Contacto con empresas, liderar la organización en tu facultad y promocionar la asociación en redes. Lo que se aprende en los grupos de trabajo.",
      en: "Contact with companies, leading the organisation in your faculty and promoting the association online. What the working groups teach you.",
    },
    body: {
      es: [
        "Participar en los grupos de trabajo, tanto a nivel local como nacional, es una gran oportunidad de desarrollo personal y de adquirir soft skills.",
        "Ganas soltura al establecer contacto con las empresas. Aprendes a liderar y a delegar cuando diriges la organización de IAESTE en tu facultad. Y trabajas la creatividad y el trabajo en equipo al colaborar en la promoción de la asociación en redes sociales.",
        "Además, cada año hay eventos nacionales e internacionales en los que los estudiantes miembros nos reunimos para trabajar en la mejora de la asociación. Es intercambio cultural, y son lazos que se estrechan.",
      ],
      en: [
        "Taking part in the working groups, locally and nationally, is a great chance to grow as a person and pick up soft skills.",
        "You gain confidence when you make contact with companies. You learn to lead and to delegate when you run IAESTE's organisation in your faculty. And you work on creativity and teamwork when you help promote the association on social media.",
        "On top of that, every year there are national and international events where student members meet to work on improving the association. It is cultural exchange, and ties that grow closer.",
      ],
    },
  },
  {
    studentName: "Blanca Marquina",
    committeeSlug: "valencia",
    city: "Valencia",
    homeUniversity: "Universitat Politècnica de València",
    photo: {
      filename: "experience-blanca.jpg",
      alt: "Retrato de Blanca Marquina",
    },
    degree: { es: "Ingeniería Industrial", en: "Industrial Engineering" },
    role: {
      es: "Ingeniera industrial, voluntaria desde la UPV",
      en: "Industrial engineer, volunteer from UPV",
    },
    title: {
      es: "Una vía para crecer, dentro y fuera del trabajo",
      en: "A way to grow, at work and beyond",
    },
    slug: { es: "blanca-una-via-para-crecer", en: "blanca-a-way-to-grow" },
    quote: { es: "IAESTE cambia vidas.", en: "IAESTE changes lives." },
    excerpt: {
      es: "Ingeniera industrial. Empezó como voluntaria en la Universitat Politècnica de València y ha representado a IAESTE España en el ámbito internacional.",
      en: "An industrial engineer who started as a volunteer at the Universitat Politècnica de València and has represented IAESTE Spain internationally.",
    },
    body: {
      es: [
        "Soy Blanca, ingeniera industrial. He formado parte de la Secretaría General de IAESTE España junto con mi compañera Irene.",
        "Para mí, IAESTE ha sido y es una vía para desarrollarme tanto personal como profesionalmente. Desde que empecé como voluntaria en la Universitat Politècnica de València he asumido multitud de funciones que me han acercado al mundo laboral y me han permitido desarrollar mis competencias transversales.",
        "Representar a IAESTE a nivel internacional me ha dado la oportunidad de conocer personas, culturas y lugares increíbles, y han sido clave en mi desarrollo profesional y personal. IAESTE cambia vidas.",
      ],
      en: [
        "I am Blanca, an industrial engineer. I have been part of IAESTE Spain's General Secretariat together with my colleague Irene.",
        "For me, IAESTE has been and still is a way to grow both personally and professionally. Since I started as a volunteer at the Universitat Politècnica de València I have taken on many roles that brought me closer to working life and let me build my transferable skills.",
        "Representing IAESTE internationally has let me meet incredible people, cultures and places, and they have been key to my professional and personal development. IAESTE changes lives.",
      ],
    },
  },
  {
    studentName: "Xosep",
    committeeSlug: "valencia",
    city: "Valencia",
    homeUniversity: "Universitat Politècnica de València",
    featured: true,
    photo: { filename: "experience-xosep.jpg", alt: "Retrato de Xosep" },
    role: {
      es: "Delegado de IAESTE en la Comunitat Valenciana",
      en: "IAESTE delegate for the Valencian Community",
    },
    title: {
      es: "Una decisión en segundo de carrera",
      en: "A decision in my second year",
    },
    slug: {
      es: "xosep-una-decision-en-segundo",
      en: "xosep-a-decision-in-second-year",
    },
    quote: {
      es: "IAESTE te marca en la vida.",
      en: "IAESTE leaves its mark on your life.",
    },
    excerpt: {
      es: "Empezó como delegado de su escuela en la UPV y hoy representa a IAESTE en toda la Comunitat Valenciana. Amigos de todo el mundo y contactos en casa.",
      en: "He began as his school's delegate at UPV and now represents IAESTE across the Valencian Community. Friends from all over the world and contacts at home.",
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
