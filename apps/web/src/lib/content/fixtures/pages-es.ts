import type { StaticPage, StaticPageKey } from "../types";
import { h3, p, rich, ul } from "./helpers";

type Draft = Omit<StaticPage, "key" | "updatedAt">;

/** Development fixtures for the fixed pages, in Spanish. */
export const pagesEs: Record<StaticPageKey, Draft> = {
  about: {
    title: "Sobre IAESTE España",
    lead: "Una asociación de estudiantes, sin ánimo de lucro, que forma parte de una red internacional nacida en 1948.",
    heroImage: {
      url: "/images/placeholder-hero-3.jpg",
      alt: "Fondo decorativo azul marino con el emblema de IAESTE",
      width: 2400,
      height: 1350,
    },
    sections: [
      {
        id: "who",
        heading: "Quiénes somos",
        body: rich(
          p(
            "IAESTE (International Association for the Exchange of Students for Technical Experience) es una asociación internacional sin ánimo de lucro. Representa a estudiantes, empresas y universidades a través de prácticas remuneradas en el extranjero.",
          ),
          p(
            "Se fundó en enero de 1948 en el Imperial College de Londres, con representantes de 10 países europeos. España se unió en 1951.",
          ),
        ),
      },
      {
        id: "what",
        heading: "Qué hacemos",
        body: rich(
          p(
            "Estudiantes de universidades españolas hacen prácticas en el extranjero, y estudiantes de todo el mundo vienen a hacerlas aquí.",
          ),
          p(
            "Todo lo mueven cientos de estudiantes voluntarios: reciben a quienes llegan, organizan eventos, hacen marketing, hablan con empresas y se ocupan de los trámites. Es trabajo real, y también una forma de aprender.",
          ),
        ),
        image: {
          url: "/images/placeholder-section-1.jpg",
          alt: "Ilustración decorativa con el emblema de IAESTE sobre fondo azul",
          width: 1200,
          height: 800,
        },
      },
      {
        id: "values",
        heading: "Misión y valores",
        body: rich(
          p(
            "Tendemos puentes entre culturas a través de la experiencia técnica. Queremos dar a estudiantes de enseñanza superior experiencia práctica relacionada con sus estudios, ofrecer a las empresas personas motivadas y enriquecer a las comunidades que las acogen.",
          ),
          p(
            "Trabajamos con independencia del origen, la cultura, el sexo, la orientación sexual, la identidad o expresión de género, las creencias y la discapacidad. Nuestros valores: confianza, compromiso, diversidad, crecimiento y amistad.",
          ),
        ),
      },
    ],
  },
  students: {
    title: "Prácticas en el extranjero",
    lead: "Prácticas remuneradas en tu campo, de 6 semanas a un año, en empresas, laboratorios y universidades de otros países.",
    heroImage: {
      url: "/images/placeholder-hero-4.jpg",
      alt: "Fondo decorativo azul marino con el emblema de IAESTE",
      width: 2400,
      height: 1350,
    },
    cta: { label: "Encuentra tu comité", href: "/committees" },
    sections: [
      {
        id: "offer",
        heading: "Qué te llevas",
        body: rich(
          ul(
            [
              "Experiencia en tu campo.",
              "Trabajo técnico real, relacionado con lo que estudias.",
            ],
            [
              "Una práctica pagada.",
              "Cubre, como mínimo, alojamiento, manutención y transporte.",
            ],
            [
              "Gente esperándote.",
              "IAESTE del país de destino te recibe y te ayuda a instalarte.",
            ],
            [
              "Una red para siempre.",
              "Estudiantes de todo el mundo que han hecho lo mismo que tú.",
            ],
          ),
        ),
      },
      {
        id: "how",
        heading: "Cómo se consigue una plaza",
        body: rich(
          p(
            "Las plazas salen del intercambio: tu comité local consigue prácticas en tu ciudad para estudiantes extranjeros y las intercambia por plazas fuera. Cuantas más empresas consigue tu ciudad, más estudiantes se van.",
          ),
          p(
            "Por eso el primer paso es tu comité local. Cada comité fija sus criterios para repartir las plazas, normalmente según el trabajo que haces en la asociación.",
          ),
        ),
      },
      {
        id: "who",
        heading: "Quién puede ir",
        body: rich(
          p(
            "Estudiantes universitarios de ingeniería, ciencias, arquitectura y artes aplicadas. Los requisitos concretos dependen de cada plaza: área, curso e idiomas.",
          ),
        ),
      },
    ],
  },
  companies: {
    title: "Talento técnico de todo el mundo",
    lead: "Acoge a estudiantes de otros países en prácticas, con el perfil que necesitas y sin coste de gestión.",
    heroImage: {
      url: "/images/placeholder-hero-5.jpg",
      alt: "Fondo decorativo azul marino con el emblema de IAESTE",
      width: 2400,
      height: 1350,
    },
    cta: { label: "Escribir a IAESTE", href: "mailto:office@iaeste.es" },
    sections: [
      {
        id: "why",
        heading: "Qué ofrecemos",
        body: rich(
          ul(
            [
              "Perfil a medida.",
              "Eliges especialidad, nivel de estudios, idiomas, duración y requisitos técnicos.",
            ],
            [
              "Preselección.",
              "IAESTE evalúa y filtra candidatos y te presenta a quien mejor encaja.",
            ],
            [
              "Acompañamiento.",
              "Voluntarios de IAESTE España están en contacto con el estudiante para que se adapte bien.",
            ],
          ),
        ),
      },
      {
        id: "how",
        heading: "Cómo participar",
        body: rich(
          p(
            "Escribe a ",
            { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
            " con lo que buscas. La empresa decide la duración, normalmente entre tres y 18 meses, y paga al estudiante una remuneración que cubra su estancia.",
          ),
          p(
            "Cada práctica que ofreces en España abre una plaza en el extranjero para un estudiante de tu ciudad.",
          ),
        ),
      },
    ],
  },
  universities: {
    title: "Tu universidad, en la red",
    lead: "Como centro miembro de IAESTE, tus estudiantes acceden a prácticas técnicas en todo el mundo.",
    heroImage: {
      url: "/images/placeholder-hero-5.jpg",
      alt: "Fondo decorativo azul marino con el emblema de IAESTE",
      width: 2400,
      height: 1350,
    },
    cta: { label: "Contactar", href: "/contact" },
    sections: [
      {
        id: "offer",
        heading: "Qué gana tu centro",
        body: rich(
          ul(
            [
              "Prácticas para tus estudiantes.",
              "Experiencia profesional remunerada en su campo, en otros países.",
            ],
            [
              "Internacionalización.",
              "Estudiantes que vuelven con otra perspectiva, y estudiantes de fuera que llegan a tu ciudad.",
            ],
            [
              "Una red global.",
              "Estudiantes, antiguos alumnos, empresas y universidades de todo el mundo.",
            ],
          ),
        ),
      },
      {
        id: "how",
        heading: "Cómo ser centro miembro",
        body: rich(
          p(
            "Se solicita al Secretariado Nacional. El centro completa un registro básico, paga una cuota anual y designa a un profesor responsable y a un delegado de centro, el estudiante que coordina la actividad.",
          ),
        ),
      },
    ],
  },
  experiences: {
    title: "Experiencias",
    lead: "Personas de la red cuentan lo que han vivido con IAESTE.",
    sections: [],
  },
  blog: {
    title: "Blog",
    lead: "Cómo funciona IAESTE, novedades de la red y guías para irte de prácticas.",
    sections: [],
  },
  events: {
    title: "Eventos",
    lead: "Sesiones informativas, encuentros y actividades de los comités.",
    sections: [],
  },
  committees: {
    title: "Comités locales",
    lead: "Cada comité es un grupo de estudiantes de una universidad. Es tu primer contacto con IAESTE.",
    cta: { label: "Fundar un comité", href: "/get-involved" },
    sections: [],
  },
  "get-involved": {
    title: "Únete a la red",
    lead: "Entra en el comité de tu universidad o funda uno nuevo. Aquí se aprende haciendo, y se hacen amigos para siempre.",
    heroImage: {
      url: "/images/placeholder-hero-4.jpg",
      alt: "Fondo decorativo azul marino con el emblema de IAESTE",
      width: 2400,
      height: 1350,
    },
    sections: [
      {
        id: "join",
        heading: "Entra en tu comité",
        body: rich(
          p(
            "Los comités buscan empresas, reciben a estudiantes de todo el mundo, organizan eventos y llevan las redes. Todo eso cuenta: es como se ganan las plazas para irse.",
          ),
        ),
      },
      {
        id: "found",
        heading: "Funda uno en tu universidad",
        body: rich(
          p(
            "Si en tu campus no hay comité, te ayudamos a crearlo: qué necesitas, cómo hablar con tu universidad y cómo conseguir las primeras empresas.",
          ),
          h3("Qué hace falta"),
          ul(
            "Un grupo de estudiantes con ganas.",
            "Un profesor o profesora que os apoye.",
            "El apoyo de tu escuela o facultad para ser centro miembro.",
          ),
        ),
      },
    ],
  },
  contact: {
    title: "Contacto",
    lead: "Para empezar, lo mejor es tu comité local. Para todo lo demás, escríbenos.",
    sections: [],
  },
  faq: {
    title: "Preguntas frecuentes",
    lead: "Lo que más nos preguntan estudiantes, empresas y universidades.",
    sections: [],
  },
  privacy: {
    title: "Privacidad",
    lead: "Cómo trata IAESTE España los datos personales.",
    heroImage: {
      url: "/images/placeholder-hero-3.jpg",
      alt: "Fondo decorativo azul marino con el emblema de IAESTE",
      width: 2400,
      height: 1350,
    },
    sections: [
      {
        id: "controller",
        heading: "Responsable",
        body: rich(
          p(
            "El responsable del tratamiento es la Dirección de IAESTE España. Puedes contactar escribiendo a ",
            { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
            ".",
          ),
        ),
      },
      {
        id: "basis",
        heading: "Base legal",
        body: rich(
          p(
            "Tratamos los datos conforme al Reglamento (UE) 2016/679 (RGPD). Este texto es provisional y se sustituirá por la versión revisada de la política de privacidad.",
          ),
        ),
      },
    ],
  },
};
