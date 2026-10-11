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

import type { ImageSpec } from "./images";

/** A person's photo, described in every language. */
const portrait = (
  filename: string,
  name: string,
  width: number,
  height: number,
): ImageSpec => ({
  filename,
  width,
  height,
  alt: {
    es: `Retrato de ${name}`,
    en: `Portrait of ${name}`,
    ca: `Retrat de ${name}`,
  },
});

export interface ExperienceSeed {
  /** Name as it appears on the card. First names come from the photo files. */
  studentName: string;
  /** Only when the person names their committee. */
  committeeSlug?: string;
  city?: string;
  homeUniversity?: string;
  featured?: boolean;
  photo: ImageSpec;
  degree?: { es: string; en: string; ca: string };
  /** Shown under the name; what the person did in IAESTE. */
  role: { es: string; en: string; ca: string };
  title: { es: string; en: string; ca: string };
  slug: { es: string; en: string; ca: string };
  quote: { es: string; en: string; ca: string };
  /** Listing summary and search description. */
  excerpt: { es: string; en: string; ca: string };
  body: { es: string[]; en: string[]; ca: string[] };
}

export const experiences: ExperienceSeed[] = [
  {
    studentName: "Irene Delgado",
    committeeSlug: "zaragoza",
    city: "Zaragoza",
    featured: true,
    photo: portrait("experience-irene.jpg", "Irene Delgado", 600, 507),
    role: {
      es: "De voluntaria en Zaragoza a Secretaria Nacional",
      en: "From volunteer in Zaragoza to National Secretary",
      ca: "De voluntària a Saragossa a secretària nacional",
    },
    title: {
      es: "Siete años en IAESTE",
      en: "Seven years in IAESTE",
      ca: "Set anys a IAESTE",
    },
    slug: {
      es: "irene-siete-anos-en-iaeste",
      en: "irene-seven-years-in-iaeste",
      ca: "irene-set-anys-a-iaeste",
    },
    quote: {
      es: "IAESTE me ha dado la oportunidad de conocer lugares y personas maravillosas alrededor del mundo.",
      en: "IAESTE has given me the chance to get to know wonderful places and people around the world.",
      ca: "IAESTE m'ha donat l'oportunitat de conèixer llocs i persones meravelloses arreu del món.",
    },
    excerpt: {
      es: "Empezó como una voluntaria más en el comité local de Zaragoza y llegó a coordinar la asociación a nivel nacional desde la Secretaría General.",
      en: "She started as one more volunteer in the Zaragoza local committee and went on to coordinate the association nationally from the General Secretariat.",
      ca: "Va començar com una voluntària més al comitè local de Saragossa i va arribar a coordinar l'associació a escala nacional des de la Secretaria General.",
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
      ca: [
        "Em dic Irene Delgado i fa set anys que soc a IAESTE. Vaig començar com una voluntària més al comitè local de Saragossa i he anat creixent dins l'associació fins a arribar a secretària nacional.",
        "IAESTE m'ha donat bona part de les meves aptituds professionals i personals, i l'oportunitat de conèixer llocs i persones meravelloses arreu del món. Tot això ha enriquit la meva formació.",
        "Com a secretària nacional, la meva feina ha estat gestionar i coordinar l'associació a escala nacional, des de la Secretaria General. És l'equip que representa IAESTE Espanya davant la resta de països i que treballa dia a dia amb els nostres estudiants, amb les empreses i amb les universitats espanyoles per continuar creixent.",
      ],
    },
  },
  {
    studentName: "Poyatos",
    photo: portrait("experience-poyatos.jpg", "Poyatos", 600, 600),
    role: {
      es: "Coordinadora de Marketing de IAESTE España",
      en: "Marketing Coordinator, IAESTE Spain",
      ca: "Coordinadora de màrqueting d'IAESTE Espanya",
    },
    title: {
      es: "Marketing en mi comité y a nivel nacional",
      en: "Marketing in my committee and nationally",
      ca: "Màrqueting al meu comitè i a escala nacional",
    },
    slug: {
      es: "poyatos-marketing-en-iaeste",
      en: "poyatos-marketing-in-iaeste",
      ca: "poyatos-marqueting-a-iaeste",
    },
    quote: {
      es: "Gracias a IAESTE he conseguido unas prácticas y amistades para toda la vida.",
      en: "Thanks to IAESTE I have found an internship and friendships for life.",
      ca: "Gràcies a IAESTE he aconseguit unes pràctiques i amistats per a tota la vida.",
    },
    excerpt: {
      es: "Lleva las redes sociales de IAESTE España y el equipo de marketing de su comité local. Documentación, equipos y unas prácticas por el camino.",
      en: "She runs IAESTE Spain's social media and her local committee's marketing team. Paperwork, teams and an internship along the way.",
      ca: "Porta les xarxes socials d'IAESTE Espanya i l'equip de màrqueting del seu comitè local. Documentació, equips i unes pràctiques pel camí.",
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
      ca: [
        "Soc la coordinadora de màrqueting d'IAESTE Espanya i porto les xarxes socials a escala nacional. Al meu comitè local també m'encarrego de l'equip de màrqueting.",
        "La feina m'ha donat habilitats que no s'aprenen a classe, com gestionar documentació i organitzar un equip. Cada campanya cal explicar què és IAESTE, quan s'obren els terminis i què fem als comitès, i fer-ho de manera que arribi als estudiants.",
        "Gràcies a IAESTE he aconseguit unes pràctiques i amistats per a tota la vida.",
      ],
    },
  },
  {
    studentName: "Javi",
    photo: portrait("experience-javi.jpg", "Javi", 600, 600),
    role: {
      es: "Voluntario de IAESTE España",
      en: "IAESTE Spain volunteer",
      ca: "Voluntari d'IAESTE Espanya",
    },
    title: {
      es: "Aprender a llevar la voz del grupo",
      en: "Learning to carry the group's voice",
      ca: "Aprendre a portar la veu del grup",
    },
    slug: {
      es: "javi-la-voz-del-grupo",
      en: "javi-the-groups-voice",
      ca: "javi-la-veu-del-grup",
    },
    quote: {
      es: "Hay veces en las que uno solo no es capaz de ver lo que otros llevan sabiendo años.",
      en: "There are times when, on your own, you cannot see what others have known for years.",
      ca: "Hi ha vegades que un, tot sol, no és capaç de veure el que altres fa anys que saben.",
    },
    excerpt: {
      es: "Debatir, opinar y aprender a defender la opinión del conjunto. Y la CoCon, un encuentro que todo el que lo vive quiere repetir.",
      en: "Debating, giving your view and learning to speak for the group. And CoCon, a gathering everyone who has been wants to repeat.",
      ca: "Debatre, opinar i aprendre a defensar l'opinió del conjunt. I la CoCon, una trobada que tothom que la viu vol repetir.",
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
      ca: [
        "Debatre, opinar i compartir punts de vista. Sobretot, aprendre a portar l'opinió del conjunt de manera que pugui ser escoltada. Això és el que m'ha donat IAESTE.",
        "I la CoCon, és clar. Una trobada que tothom que la viu vol repetir.",
        "Entrar a l'entorn internacional d'IAESTE és una gran oportunitat per observar el món des d'altres perspectives. Hi ha vegades que un, tot sol, no és capaç de veure el que altres fa anys que saben.",
      ],
    },
  },
  {
    studentName: "Naty",
    featured: true,
    photo: portrait("experience-naty.jpg", "Naty", 375, 600),
    role: {
      es: "Voluntaria de IAESTE España",
      en: "IAESTE Spain volunteer",
      ca: "Voluntària d'IAESTE Espanya",
    },
    title: {
      es: "Grupos de trabajo, empresas y redes",
      en: "Working groups, companies and social media",
      ca: "Grups de treball, empreses i xarxes",
    },
    slug: {
      es: "naty-grupos-de-trabajo",
      en: "naty-working-groups",
      ca: "naty-grups-de-treball",
    },
    quote: {
      es: "Participar en los grupos de trabajo es una gran oportunidad de desarrollo personal.",
      en: "Taking part in the working groups is a great chance to grow as a person.",
      ca: "Participar en els grups de treball és una gran oportunitat de desenvolupament personal.",
    },
    excerpt: {
      es: "Contacto con empresas, liderar la organización en tu facultad y promocionar la asociación en redes. Lo que se aprende en los grupos de trabajo.",
      en: "Contact with companies, leading the organisation in your faculty and promoting the association online. What the working groups teach you.",
      ca: "Contacte amb empreses, liderar l'organització a la teva facultat i promocionar l'associació a les xarxes. El que s'aprèn als grups de treball.",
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
      ca: [
        "Participar en els grups de treball, tant a escala local com nacional, és una gran oportunitat de desenvolupament personal i d'adquirir soft skills.",
        "Guanyes desimboltura a l'hora d'establir contacte amb les empreses. Aprens a liderar i a delegar quan dirigeixes l'organització d'IAESTE a la teva facultat. I treballes la creativitat i el treball en equip quan col·labores en la promoció de l'associació a les xarxes socials.",
        "A més, cada any hi ha esdeveniments nacionals i internacionals en què els estudiants membres ens reunim per treballar en la millora de l'associació. És intercanvi cultural, i són llaços que s'estrenyen.",
      ],
    },
  },
  {
    studentName: "Blanca Marquina",
    committeeSlug: "valencia",
    city: "Valencia",
    homeUniversity: "Universitat Politècnica de València",
    photo: portrait("experience-blanca.jpg", "Blanca Marquina", 547, 600),
    degree: {
      es: "Ingeniería Industrial",
      en: "Industrial Engineering",
      ca: "Enginyeria Industrial",
    },
    role: {
      es: "Ingeniera industrial, voluntaria desde la UPV",
      en: "Industrial engineer, volunteer from UPV",
      ca: "Enginyera industrial, voluntària des de la UPV",
    },
    title: {
      es: "Una vía para crecer, dentro y fuera del trabajo",
      en: "A way to grow, at work and beyond",
      ca: "Una via per créixer, dins i fora de la feina",
    },
    slug: {
      es: "blanca-una-via-para-crecer",
      en: "blanca-a-way-to-grow",
      ca: "blanca-una-via-per-creixer",
    },
    quote: {
      es: "IAESTE cambia vidas.",
      en: "IAESTE changes lives.",
      ca: "IAESTE canvia vides.",
    },
    excerpt: {
      es: "Ingeniera industrial. Empezó como voluntaria en la Universitat Politècnica de València y ha representado a IAESTE España en el ámbito internacional.",
      en: "An industrial engineer who started as a volunteer at the Universitat Politècnica de València and has represented IAESTE Spain internationally.",
      ca: "Enginyera industrial. Va començar com a voluntària a la Universitat Politècnica de València i ha representat IAESTE Espanya en l'àmbit internacional.",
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
      ca: [
        "Soc la Blanca, enginyera industrial. He format part de la Secretaria General d'IAESTE Espanya juntament amb la meva companya Irene.",
        "Per a mi, IAESTE ha estat i és una via per créixer tant en l'àmbit personal com en el professional. Des que vaig començar com a voluntària a la Universitat Politècnica de València he assumit moltíssimes funcions que m'han acostat al món laboral i m'han permès desenvolupar les meves competències transversals.",
        "Representar IAESTE a escala internacional m'ha donat l'oportunitat de conèixer persones, cultures i llocs increïbles, i han estat clau en el meu desenvolupament professional i personal. IAESTE canvia vides.",
      ],
    },
  },
  {
    studentName: "Xosep",
    committeeSlug: "valencia",
    city: "Valencia",
    homeUniversity: "Universitat Politècnica de València",
    featured: true,
    photo: portrait("experience-xosep.jpg", "Xosep", 600, 600),
    role: {
      es: "Delegado de IAESTE en la Comunitat Valenciana",
      en: "IAESTE delegate for the Valencian Community",
      ca: "Delegat d'IAESTE a la Comunitat Valenciana",
    },
    title: {
      es: "Una decisión en segundo de carrera",
      en: "A decision in my second year",
      ca: "Una decisió a segon de carrera",
    },
    slug: {
      es: "xosep-una-decision-en-segundo",
      en: "xosep-a-decision-in-second-year",
      ca: "xosep-una-decisio-a-segon",
    },
    quote: {
      es: "IAESTE te marca en la vida.",
      en: "IAESTE leaves its mark on your life.",
      ca: "IAESTE et marca la vida.",
    },
    excerpt: {
      es: "Empezó como delegado de su escuela en la UPV y hoy representa a IAESTE en toda la Comunitat Valenciana. Amigos de todo el mundo y contactos en casa.",
      en: "He began as his school's delegate at UPV and now represents IAESTE across the Valencian Community. Friends from all over the world and contacts at home.",
      ca: "Va començar com a delegat de la seva escola a la UPV i avui representa IAESTE a tota la Comunitat Valenciana. Amics d'arreu del món i contactes a casa.",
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
      ca: [
        "El meu recorregut a IAESTE va començar a segon de carrera, com a delegat de la meva escola a la Universitat Politècnica de València. Aquella decisió em va canviar la vida. Avui tinc l'honor de ser el delegat d'IAESTE a la Comunitat Valenciana.",
        "IAESTE ofereix una experiència única. Et permet submergir-te al cent per cent en una altra cultura. He fet amics d'arreu del món i he construït connexions professionals aquí, a la Comunitat Valenciana.",
        "La influència d'IAESTE és tan profunda que els meus companys de València solen dir que IAESTE et marca la vida. No subestimis l'impacte que pot tenir en la teva.",
      ],
    },
  },
];
