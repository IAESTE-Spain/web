import { h, p, richText } from "../rich-text";
import { audiencesEs } from "./audiences-es";
import { committeesLink, figures, interestForm } from "./page-parts";

/**
 * Page copy in Spanish. Adapted from the old iaeste.es pages (Sobre IAESTE,
 * Misión y valores, Estudiantes, Ventajas, Empresas, Entidades
 * patrocinadoras, Universidades, Únete a IAESTE, FAQ; checked 2026-09-25):
 * shortened, in sentence case, and without the old site's inconsistent
 * figures. Every figure here carries its source and date.
 *
 * Images are not part of the copy; `globals.ts` attaches them.
 */

export const pagesEs = {
  home: {
    hero: {
      eyebrow: "Work · Experience · Discover",
      heading: "Prácticas remuneradas en el extranjero",
      subheading:
        "IAESTE conecta a estudiantes de ciencias, ingeniería, tecnología y artes aplicadas con prácticas técnicas pagadas en empresas de otros países.",
      primaryCta: interestForm("Quiero irme de prácticas"),
      secondaryCta: committeesLink("Encuentra tu comité"),
    },
    audiences: {
      heading: "Para quién es IAESTE",
      intro: "Estudiantes, empresas y universidades: cada uno tiene su camino.",
      students: {
        title: "Estudiantes",
        body: "Vive una experiencia en otro país mientras ganas experiencia laboral en lo tuyo, con prácticas remuneradas.",
        linkLabel: "Cómo irte de prácticas",
      },
      companies: {
        title: "Empresas",
        body: "Incorpora talento internacional: tú defines el perfil y nosotros buscamos y preseleccionamos a la persona.",
        linkLabel: "Acoger a un estudiante",
      },
      universities: {
        title: "Universidades",
        body: "Hazte centro miembro y abre a tu alumnado prácticas técnicas en todo el mundo.",
        linkLabel: "Hacerse centro miembro",
      },
    },
    about: {
      heading: "Qué es IAESTE",
      intro:
        "IAESTE (International Association for the Exchange of Students for Technical Experience) es una asociación internacional de estudiantes, sin ánimo de lucro, que organiza prácticas remuneradas en el extranjero. Cada año, estudiantes de universidades españolas se van de prácticas y estudiantes de todo el mundo vienen a hacerlas aquí.",
      linkLabel: "Conoce IAESTE España",
    },
    stats: figures.es.world,
    experiences: {
      heading: "Experiencias",
      intro: "Lo cuentan quienes lo han vivido.",
    },
    events: {
      heading: "Próximos eventos",
      intro: "Charlas y actividades de los comités locales.",
    },
    network: {
      heading: "Una red de comités en toda España",
      intro:
        "Cada comité local es un grupo de estudiantes de tu universidad: consiguen empresas, reciben a quienes llegan y deciden quién se va. Si tu campus no tiene, puedes fundar uno.",
    },
    cta: {
      heading: "Empieza por tu comité",
      body: "Déjanos tus datos y te contamos cómo funciona en tu universidad.",
      button: interestForm("Quiero más información"),
    },
  },
  about: {
    hero: {
      heading: "Sobre IAESTE España",
      subheading:
        "Una asociación de estudiantes, sin ánimo de lucro, que forma parte de una red internacional nacida en 1948.",
    },
    whoWeAre: {
      heading: "Quiénes somos",
      body: richText(
        p(
          "IAESTE es una asociación internacional sin ánimo de lucro. Representa los intereses de estudiantes, empresas y universidades a través de prácticas remuneradas en el extranjero, de un mes a un año.",
        ),
        p(
          "Además de experiencia profesional, las prácticas son una experiencia personal y cultural: abren perspectivas nuevas y ayudan a superar prejuicios.",
        ),
        h("h3", "Qué hacemos"),
        p(
          "En España, nuestros estudiantes hacen estancias en el extranjero mientras estudiantes de todo el mundo vienen a hacer sus prácticas aquí.",
        ),
        p(
          "Todo lo mueven estudiantes voluntarios: reciben a quienes llegan, organizan eventos, hacen marketing, hablan con empresas y se ocupan de los trámites. Es trabajo real, y también una forma de aprender.",
        ),
      ),
    },
    milestones: [
      {
        year: 1948,
        title: "Nace IAESTE",
        description:
          "Representantes de 10 países europeos la fundan en enero de 1948 en el Imperial College de Londres.",
      },
      {
        year: 1951,
        title: "España se une",
        description: "España pasa a ser país miembro de IAESTE.",
      },
      {
        year: 2005,
        title: "Asociación registrada en Luxemburgo",
        description:
          "IAESTE se constituye como asociación registrada según la ley de Luxemburgo.",
      },
    ],
    stats: figures.es.spain,
    mission: {
      heading: "Misión",
      body: "Promover el entendimiento internacional, la cooperación y la confianza entre estudiantes, instituciones académicas, empresas y la sociedad; ofrecer un programa de formación práctica de calidad, y hacerlo con independencia del origen, la cultura, el sexo, la orientación sexual, la identidad o expresión de género, las creencias y la discapacidad.",
    },
    vision: {
      heading: "Visión",
      body: "Tendemos puentes entre todas las culturas a través de la experiencia técnica.",
    },
    values: {
      heading: "Valores",
      intro:
        "Nos comprometemos a fomentar el entendimiento internacional y a construir el futuro de la gente joven.",
      items: [
        { title: "Confianza" },
        { title: "Compromiso" },
        { title: "Diversidad" },
        { title: "Crecimiento" },
        { title: "Amistad" },
      ],
    },
    team: {
      heading: "Equipo",
      intro: "Las personas que coordinan IAESTE España.",
    },
  },
  ...audiencesEs,
  join: {
    hero: {
      heading: "Participa en IAESTE",
      subheading:
        "Únete al comité de tu universidad o funda uno nuevo. Aquí se aprende haciendo, y se hacen amistades para toda la vida.",
      primaryCta: committeesLink("Encuentra tu comité"),
      secondaryCta: interestForm("No hay comité en mi universidad"),
    },
    volunteer: {
      heading: "Hazte voluntario",
      intro:
        "Ser voluntario es la mejor forma de prepararte para tu futuro laboral, y la vía para conseguir tus propias prácticas.",
      items: [
        {
          title: "Desarrollo personal",
          description:
            "Presentaciones, gestión de eventos, recursos humanos, tecnología y relaciones públicas.",
        },
        {
          title: "Internacionalización",
          description:
            "Una red de estudiantes de todo el mundo, eventos y proyectos compartidos.",
        },
        {
          title: "Cumple tus metas",
          description:
            "Consigue tu práctica en el extranjero y ayuda a que otros estudiantes consigan la suya.",
        },
        {
          title: "Amplía tu red",
          description:
            "Contactos profesionales en empresas y amistades en todos los continentes.",
        },
      ],
    },
    startCommittee: {
      heading: "Funda un comité",
      intro: "Si tu campus no tiene comité, te ayudamos a ponerlo en marcha.",
      steps: [
        {
          title: "Escríbenos",
          description:
            "Déjanos tus datos o escribe a office@iaeste.es y te contamos qué hace falta.",
        },
        {
          title: "Habla con tu universidad",
          description:
            "El centro se hace miembro y nombra a un profesor responsable y a un delegado.",
        },
        {
          title: "Busca las primeras empresas",
          description:
            "Cada práctica que consigas en tu ciudad es una plaza en el extranjero para tu comité.",
        },
      ],
    },
    network: {
      heading: "Comités locales",
      intro: "Encuentra el comité más cercano.",
    },
    cta: {
      heading: "¿Te apuntas?",
      body: "Déjanos tus datos y te ponemos en contacto con tu comité.",
      button: interestForm("Quiero participar"),
    },
  },
  contact: {
    hero: {
      heading: "Contacto",
      subheading:
        "Si eres estudiante, tu comité local es el mejor punto de partida. Para todo lo demás, escríbenos.",
    },
    channels: [
      {
        label: "Empresas y patrocinio",
        email: "office@iaeste.es",
        description: "Ofrecer prácticas o colaborar con IAESTE España.",
      },
      {
        label: "Universidades",
        email: "office@iaeste.es",
        description: "Hacerse centro miembro.",
      },
      {
        label: "Otras consultas",
        email: "office@iaeste.es",
        description: "Secretariado Nacional de IAESTE España.",
      },
    ],
    form: {
      heading: "Escríbenos",
      intro: "Te respondemos lo antes posible.",
    },
  },
};

export type PageCopy = typeof pagesEs;
