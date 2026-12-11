import type { ImageKey } from "./images";
import type { PostSeed } from "./post-seed";
import { tags } from "./post-seed";

/** A post written by a local committee, shown on the committee's site. */
export type CommitteePostSeed = Omit<PostSeed, "cover" | "seo"> & {
  /** Cover, one of the committee's own photos. */
  photo: ImageKey;
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  /** Also listed on the national blog. */
  alsoOnNational: boolean;
};

/**
 * Lleida's news, from what the committee published on its site and its
 * Instagram account. Oldest first.
 */
export const committeePosts: CommitteePostSeed[] = [
  {
    committeeSlug: "lleida",
    alsoOnNational: true,
    slug: {
      es: "lleida-acogio-la-asamblea-general",
      en: "lleida-hosted-the-general-assembly",
      ca: "lleida-va-acollir-lassemblea-general",
    },
    title: {
      es: "Lleida acogió la asamblea general de IAESTE España",
      en: "Lleida hosted the IAESTE Spain general assembly",
      ca: "Lleida va acollir l'assemblea general d'IAESTE Espanya",
    },
    excerpt: {
      es: "Tres días de asamblea en Lleida, del 3 al 5 de octubre de 2025, con el comité local como anfitrión.",
      en: "Three days of assembly in Lleida, from 3 to 5 October 2025, with the local committee as host.",
      ca: "Tres dies d'assemblea a Lleida, del 3 al 5 d'octubre de 2025, amb el comitè local com a amfitrió.",
    },
    tags: [tags.committees],
    photo: "lleidaAssembly",
    publishedAt: "2025-10-25T09:00:00.000Z",
    body: {
      es: [
        "Del 3 al 5 de octubre de 2025 Lleida fue la sede de la asamblea general ordinaria de IAESTE España, y IAESTE LC Lleida hizo de anfitrión.",
        "La asamblea es el órgano que decide en IAESTE España. Cada centro miembro tiene un voto, y allí se aprueban las cuotas, se cambia el reglamento y se eligen los cargos.",
        "Fueron tres días de aprendizaje y compañerismo. Gracias a todas las personas que vinieron y a quienes trabajan cada día para que la asociación crezca.",
      ],
      en: [
        "From 3 to 5 October 2025 Lleida hosted the ordinary general assembly of IAESTE Spain, with IAESTE LC Lleida as host.",
        "The assembly is the body that decides in IAESTE Spain. Each member centre has one vote, and it is where fees are approved, the rules are amended and officers are elected.",
        "It was three days of learning and good company. Thank you to everyone who came and to everyone who works every day to help the association grow.",
      ],
      ca: [
        "Del 3 al 5 d'octubre de 2025 Lleida va ser la seu de l'assemblea general ordinària d'IAESTE Espanya, i IAESTE LC Lleida en va ser l'amfitrió.",
        "L'assemblea és l'òrgan que decideix a IAESTE Espanya. Cada centre membre hi té un vot, i s'hi aproven les quotes, es modifica el reglament i s'escullen els càrrecs.",
        "Van ser tres dies d'aprenentatge i companyonia. Gràcies a totes les persones que van venir i a qui treballa cada dia perquè l'associació creixi.",
      ],
    },
  },
  {
    committeeSlug: "lleida",
    alsoOnNational: false,
    slug: {
      es: "fin-de-semana-en-madrid-subasta-nacional",
      en: "weekend-in-madrid-national-auction",
      ca: "cap-de-setmana-a-madrid-subhasta-nacional",
    },
    title: {
      es: "Un fin de semana en Madrid para la subasta nacional",
      en: "A weekend in Madrid for the national auction",
      ca: "Un cap de setmana a Madrid per a la subhasta nacional",
    },
    excerpt: {
      es: "El comité viajó a Madrid para la subasta nacional de IAESTE España, donde los comités eligen las plazas en el extranjero para sus estudiantes.",
      en: "The committee travelled to Madrid for the IAESTE Spain national auction, where committees choose the places abroad for their students.",
      ca: "El comitè va viatjar a Madrid per a la subhasta nacional d'IAESTE Espanya, on els comitès trien les places a l'estranger per als seus estudiants.",
    },
    tags: [tags.committees, tags.programme],
    photo: "lleidaAuctionDinner",
    publishedAt: "2026-02-10T09:00:00.000Z",
    body: {
      es: [
        "A principios de febrero viajamos a Madrid para la subasta nacional de IAESTE España.",
        "En la subasta, los comités eligen, especialidad por especialidad, las plazas en el extranjero que IAESTE España ha conseguido a cambio de las ofertas de sus empresas. Las plazas que elige el comité son las que después pueden pedir los estudiantes de la UdL.",
        "También paseamos juntos por el Retiro y la plaza Mayor, y volvimos con plazas para la UdL y amigos de otros comités. Gracias a IAESTE España por la organización y a todos los comités por su trabajo.",
      ],
      en: [
        "In early February we travelled to Madrid for the IAESTE Spain national auction.",
        "At the auction, committees choose, specialty by specialty, the places abroad that IAESTE Spain has received in exchange for its companies' offers. The places the committee picks are the ones UdL students can then apply for.",
        "We also walked around the Retiro and the Plaza Mayor together, and came home with places for the UdL and friends from other committees. Thank you to IAESTE Spain for organising it and to every committee for their work.",
      ],
      ca: [
        "A principis de febrer vam viatjar a Madrid per a la subhasta nacional d'IAESTE Espanya.",
        "A la subhasta, els comitès trien, especialitat per especialitat, les places a l'estranger que IAESTE Espanya ha aconseguit a canvi de les ofertes de les seves empreses. Les places que tria el comitè són les que després poden demanar els estudiants de la UdL.",
        "També vam passejar junts pel Retiro i la plaza Mayor, i vam tornar amb places per a la UdL i amics d'altres comitès. Gràcies a IAESTE Espanya per l'organització i a tots els comitès per la feina.",
      ],
    },
  },
  {
    committeeSlug: "lleida",
    alsoOnNational: false,
    slug: {
      es: "si-vienes-a-lleida-de-practicas",
      en: "coming-to-lleida-on-an-internship",
      ca: "si-vens-a-lleida-de-practiques",
    },
    title: {
      es: "Si vienes a Lleida de prácticas",
      en: "Coming to Lleida on an internship",
      ca: "Si vens a Lleida de pràctiques",
    },
    excerpt: {
      es: "Cómo es la ciudad, qué hacer fuera del trabajo y en qué te ayuda el comité cuando llegas. Para quien tiene plaza IAESTE en Lleida o se lo está pensando.",
      en: "What the city is like, what to do outside work and how the committee helps when you arrive. For anyone with an IAESTE place in Lleida, or thinking about one.",
      ca: "Com és la ciutat, què pots fer fora de la feina i en què t'ajuda el comitè quan arribes. Per a qui té plaça IAESTE a Lleida o s'ho està plantejant.",
    },
    tags: [tags.students],
    photo: "lleidaHero",
    publishedAt: "2026-09-01T09:00:00.000Z",
    body: {
      es: [
        { h2: "Cómo es Lleida" },
        "Lleida tiene unos 140 000 habitantes y se cruza a pie de punta a punta. Está a poco más de una hora de Barcelona en tren de alta velocidad, y el Pirineo queda lo bastante cerca para ir un fin de semana. La Universitat de Lleida tiene sus campus repartidos por el centro y en Cappont, al otro lado del río Segre.",
        { h2: "Qué puedes hacer" },
        {
          ul: [
            "La Seu Vella, la catedral antigua que corona el cerro y se ve desde toda la ciudad. Debajo están el eje comercial y el casco histórico.",
            "La orilla del Segre, el parque que sigue el río por toda la ciudad. Es donde la gente corre, va en bici y pasea.",
            "El Pirineo, con esquí en invierno y senderismo en verano.",
            "Comida y fiestas. Caracoles, aceite de Les Garrigues y fruta de la llanura. La fiesta grande es el Aplec del Caragol, en mayo, y a finales de octubre llega la Castanyada, con castañas, boniatos y panellets.",
          ],
        },
        { h2: "En qué te ayudamos" },
        "IAESTE LC Lleida es un comité de estudiantes voluntarios, no una agencia. Te ayudamos porque hemos pasado por lo mismo.",
        {
          ul: [
            "Llegada y papeles. Te orientamos con los trámites que tienes que hacer al llegar y con lo que necesitas de la universidad.",
            "Alojamiento. Te ayudamos a buscar dónde vivir y te pasamos los contactos que conocemos.",
            "Actividades. Cuando podemos, organizamos salidas y encuentros con el comité y con otros estudiantes de intercambio, aunque no las hay todo el año.",
          ],
        },
        { h2: "Cómo se consigue una plaza en Lleida" },
        "Las plazas IAESTE no se piden en Lleida. Cada estudiante se presenta al comité IAESTE de su país, que gestiona las candidaturas y el intercambio. Busca el tuyo en iaeste.org.",
        "Si ya tienes plaza en Lleida o tienes una duda concreta, escríbenos a iaeste@udl.cat.",
      ],
      en: [
        { h2: "What Lleida is like" },
        "Lleida has about 140,000 inhabitants and you can walk from one end to the other. It is just over an hour from Barcelona by high-speed train, and the Pyrenees are close enough for a weekend. The Universitat de Lleida has campuses spread across the centre and in Cappont, across the river Segre.",
        { h2: "What you can do" },
        {
          ul: [
            "The Seu Vella, the old cathedral on the hill that you can see from all over the city. Below it are the main shopping street and the old town.",
            "The banks of the Segre, the park that follows the river through the whole city. It is where people run, cycle and go for walks.",
            "The Pyrenees, for skiing in winter and hiking in summer.",
            "Food and festivals. Snails, olive oil from Les Garrigues and fruit from the plain. The biggest festival is the Aplec del Caragol in May, and at the end of October comes the Castanyada, with roast chestnuts, sweet potatoes and panellets.",
          ],
        },
        { h2: "How we help" },
        "IAESTE LC Lleida is a committee of student volunteers, not an agency. We help because we have been through it ourselves.",
        {
          ul: [
            "Arrival and paperwork. We guide you through what you need to do when you arrive and what you need from the university.",
            "Housing. We help you look for somewhere to live and pass on the contacts we know.",
            "Activities. When we can, we organise outings and get-togethers with the committee and other exchange students, though not all year round.",
          ],
        },
        { h2: "How to get a place in Lleida" },
        "You do not apply for IAESTE places in Lleida. Each student applies through the IAESTE committee in their own country, which handles applications and the exchange. Find yours at iaeste.org.",
        "If you already have a place in Lleida or have a specific question, write to us at iaeste@udl.cat.",
      ],
      ca: [
        { h2: "Com és Lleida" },
        "Lleida té uns 140 000 habitants i s'hi va a peu d'una punta a l'altra. És a poc més d'una hora de Barcelona en tren d'alta velocitat, i el Pirineu queda prou a prop per anar-hi un cap de setmana. La Universitat de Lleida té els campus repartits pel centre i a Cappont, a l'altra banda del Segre.",
        { h2: "Què hi pots fer" },
        {
          ul: [
            "La Seu Vella, la catedral antiga que corona el turó i es veu des de tota la ciutat. A sota hi ha l'eix comercial i el centre històric.",
            "La llera del Segre, el parc que segueix el riu per tota la ciutat. És on la gent corre, va en bici i passeja.",
            "El Pirineu, amb esquí a l'hivern i senderisme a l'estiu.",
            "Menjar i festes. Cargols, oli de les Garrigues i fruita de la plana. La festa grossa és l'Aplec del Caragol, al maig, i a finals d'octubre arriba la Castanyada, amb castanyes, moniatos i panellets.",
          ],
        },
        { h2: "En què t'ajudem" },
        "IAESTE LC Lleida és un comitè d'estudiants voluntaris, no una agència. T'ajudem perquè hi hem passat.",
        {
          ul: [
            "Arribada i papers. T'orientem amb els tràmits que has de fer en arribar i amb el que necessites de la universitat.",
            "Allotjament. T'ajudem a buscar on viure i et passem els contactes que coneixem.",
            "Activitats. Quan podem, organitzem sortides i trobades amb el comitè i amb altres estudiants d'intercanvi, tot i que no en fem tot l'any.",
          ],
        },
        { h2: "Com s'aconsegueix una plaça a Lleida" },
        "Les places IAESTE no es demanen a Lleida. Cada estudiant es presenta al comitè IAESTE del seu país, que gestiona les candidatures i l'intercanvi. Busca el teu a iaeste.org.",
        "Si ja tens plaça a Lleida o tens un dubte concret, escriu-nos a iaeste@udl.cat.",
      ],
    },
  },
  {
    committeeSlug: "lleida",
    alsoOnNational: false,
    slug: {
      es: "empieza-el-curso-en-iaeste-lleida",
      en: "the-year-starts-at-iaeste-lleida",
      ca: "comenca-el-curs-a-iaeste-lleida",
    },
    title: {
      es: "Empieza el curso en IAESTE Lleida",
      en: "The year starts at IAESTE Lleida",
      ca: "Comença el curs a IAESTE Lleida",
    },
    excerpt: {
      es: "Sesiones informativas en la EPS y la ETSEAFiV, bienvenida a los nuevos miembros y asamblea general. Así ha empezado el curso 2026–2027.",
      en: "Information sessions at the EPS and the ETSEAFiV, a welcome for new members and the general assembly. This is how 2026–2027 began.",
      ca: "Sessions informatives a l'EPS i a l'ETSEAFiV, benvinguda als nous membres i assemblea general. Així ha començat el curs 2026–2027.",
    },
    tags: [tags.committees, tags.students],
    photo: "lleidaAssemblyDinner",
    publishedAt: "2026-10-08T09:00:00.000Z",
    body: {
      es: [
        "Al empezar el curso el comité abre inscripciones y se renueva. Estas semanas hemos dado sesiones informativas en la Escola Politècnica Superior y en la ETSEAFiV. Gracias a todas las personas que vinieron.",
        "El 1 de octubre recibimos a los nuevos miembros en la EPS. Contamos cómo funciona IAESTE y qué hace cada equipo, y acabamos con un aperitivo.",
        "El 7 de octubre celebramos la asamblea general ordinaria del comité, donde hablamos del futuro de la asociación y tomamos juntos las decisiones del curso.",
        "Si estudias en la UdL y quieres entrar en el comité, déjanos tus datos en la página Únete y te escribimos.",
      ],
      en: [
        "At the start of the academic year the committee opens sign-ups and renews itself. These past weeks we gave information sessions at the Higher Polytechnic School and at the ETSEAFiV. Thank you to everyone who came.",
        "On 1 October we welcomed the new members at the EPS. We explained how IAESTE works and what each team does, and finished with snacks.",
        "On 7 October we held the committee's ordinary general assembly, where we talked about the association's future and took the year's decisions together.",
        "If you study at the UdL and want to join the committee, leave your details on the Join page and we will write to you.",
      ],
      ca: [
        "A l'inici de curs el comitè obre inscripcions i es renova. Aquestes setmanes hem fet sessions informatives a l'Escola Politècnica Superior i a l'ETSEAFiV. Gràcies a totes les persones que hi vau venir.",
        "L'1 d'octubre vam rebre els nous membres a l'EPS. Vam explicar com funciona IAESTE i què fa cada equip, i vam acabar amb un aperitiu.",
        "El 7 d'octubre vam celebrar l'assemblea general ordinària del comitè, on vam parlar del futur de l'associació i vam prendre plegats les decisions del curs.",
        "Si estudies a la UdL i vols entrar al comitè, deixa'ns les teves dades a la pàgina Uneix-te i t'escriurem.",
      ],
    },
  },
];
