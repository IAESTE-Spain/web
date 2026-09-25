import { p, richText, ul } from "../rich-text";
import {
  committeesLink,
  contactLink,
  figures,
  interestForm,
} from "./page-parts";

/** Students, companies and universities pages, in Spanish. See `pages-es.ts`. */
export const audiencesEs = {
  students: {
    hero: {
      heading: "Haz tus prácticas en otro país",
      subheading:
        "Prácticas remuneradas en tu campo, de 6 semanas a un año, en empresas, laboratorios y universidades de otros países.",
      primaryCta: interestForm("Quiero irme de prácticas"),
      secondaryCta: committeesLink("Encuentra tu comité"),
    },
    benefits: {
      heading: "Qué te llevas",
      intro:
        "IAESTE lleva desde 1948 complementando los estudios universitarios con experiencia en el extranjero.",
      items: [
        {
          title: "Experiencia en lo tuyo",
          description:
            "Trabajo técnico real, relacionado con lo que estudias, en una empresa o centro de otro país.",
        },
        {
          title: "Prácticas pagadas",
          description:
            "La remuneración cubre como mínimo el alojamiento, la manutención y el transporte.",
        },
        {
          title: "Una red internacional",
          description:
            "Estudiantes de todo el mundo que comparten intereses y trabajan en proyectos comunes.",
        },
        {
          title: "Contactos para siempre",
          description:
            "Amistades y contactos profesionales en todos los continentes.",
        },
      ],
    },
    process: {
      heading: "Cómo funciona",
      intro:
        "Es un intercambio: las prácticas que consigue tu comité en tu ciudad se cambian por plazas en otros países.",
      steps: [
        {
          title: "Contacta con tu comité local",
          description:
            "Apúntate y participa en las actividades de IAESTE en tu universidad.",
        },
        {
          title: "Tu comité consigue prácticas",
          description:
            "Busca empresas en tu ciudad que acojan a estudiantes extranjeros. Cuantas más, más plazas para irse.",
        },
        {
          title: "Eliges y te presentas",
          description:
            "Cada comité fija el orden de elección. La empresa de destino decide con tu candidatura.",
        },
        {
          title: "Te vas",
          description:
            "IAESTE en el país de destino te recibe a la llegada y te acompaña durante la estancia.",
        },
      ],
    },
    details: {
      heading: "Requisitos y condiciones",
      body: richText(
        ul([
          "Estar matriculado en una universidad o centro con el que IAESTE España tiene acuerdo.",
          "Las prácticas duran de 6 semanas a un año.",
          "Tienes que contratar un seguro que cubra toda la estancia.",
          "Si te aceptan, la gestión tiene un coste para el estudiante; tu comité te confirma el importe vigente.",
        ]),
        p(
          "Cada comité tiene sus propios criterios de selección. Consulta los detalles con el tuyo.",
        ),
      ),
    },
    stats: figures.es.world,
    faq: { heading: "Preguntas frecuentes" },
    cta: {
      heading: "¿Te interesa?",
      body: "Déjanos tus datos y te ponemos en contacto con tu comité local.",
      button: interestForm("Quiero más información"),
    },
  },
  companies: {
    hero: {
      heading: "Incorpora talento internacional",
      subheading:
        "Acoge a estudiantes de otros países en prácticas técnicas. Tú defines el perfil; IAESTE busca, preselecciona y acompaña.",
      primaryCta: contactLink("Ofrecer una práctica"),
      secondaryCta: {
        label: "Escribir a office@iaeste.es",
        type: "external" as const,
        url: "mailto:office@iaeste.es",
      },
    },
    benefits: {
      heading: "Por qué IAESTE",
      intro: "Diversidad y excelencia, sin coste de gestión para la empresa.",
      items: [
        {
          title: "Perfil a medida",
          description:
            "Eliges la especialidad, el nivel de estudios, los idiomas, la duración y otros requisitos.",
        },
        {
          title: "Ahorro de tiempo",
          description:
            "IAESTE evalúa y filtra a los candidatos para presentarte al más adecuado.",
        },
        {
          title: "Integración",
          description:
            "Los voluntarios de IAESTE España están en contacto con el estudiante durante toda la estancia para que se adapte.",
        },
      ],
    },
    process: {
      heading: "Cómo participar",
      steps: [
        {
          title: "Escríbenos",
          description:
            "Manda un correo a office@iaeste.es o a tu comité local y te contactamos.",
        },
        {
          title: "Define el perfil",
          description:
            "Campo y nivel de estudios, requisitos concretos, idiomas y fechas.",
        },
        {
          title: "Recibe al candidato",
          description:
            "IAESTE hace la selección y te presenta a la persona que mejor encaja.",
        },
      ],
    },
    details: {
      heading: "Condiciones para la empresa",
      body: richText(
        ul([
          "La gestión de IAESTE no tiene coste para la empresa.",
          "La empresa paga al estudiante una remuneración que cubra su estancia en España y se hace cargo de la Seguridad Social y el IRPF.",
          "La duración la decide la empresa, normalmente entre tres y dieciocho meses.",
          "Hay más estudiantes disponibles en verano y a principios de año.",
        ]),
      ),
    },
    sponsorship: {
      heading: "Entidades patrocinadoras",
      intro:
        "¿Quieres apoyar a IAESTE España como entidad patrocinadora? Escríbenos a office@iaeste.es y te contactamos.",
    },
    stats: figures.es.world,
    faq: { heading: "Preguntas frecuentes de empresas" },
    cta: {
      heading: "¿Tienes una práctica que ofrecer?",
      body: "Escríbenos y te explicamos los siguientes pasos.",
      button: contactLink("Contactar"),
    },
  },
  universities: {
    hero: {
      heading: "Abre el mundo a tu alumnado",
      subheading:
        "Hazte centro miembro de IAESTE y ofrece a tus estudiantes prácticas técnicas remuneradas en el extranjero.",
      primaryCta: contactLink("Hacerse centro miembro"),
      secondaryCta: committeesLink("Ver comités locales"),
    },
    benefits: {
      heading: "Por qué ser centro miembro",
      items: [
        {
          title: "Prácticas profesionales",
          description:
            "Tus estudiantes aplican lo que aprenden en entornos de trabajo reales de otros países.",
        },
        {
          title: "Internacionalización",
          description:
            "Habilidades interculturales, adaptabilidad y apertura de mente en tu comunidad universitaria.",
        },
        {
          title: "Una red global",
          description:
            "Tu universidad entra en una red de instituciones y empresas comprometidas con el intercambio y la cooperación técnica.",
        },
        {
          title: "Apoyo de principio a fin",
          description:
            "Desde la solicitud hasta el final de la estancia, IAESTE asesora y acompaña a los estudiantes.",
        },
      ],
    },
    process: {
      heading: "Cómo hacerse centro miembro",
      steps: [
        {
          title: "Solicitud",
          description: "Se pide al Secretariado Nacional de IAESTE España.",
        },
        {
          title: "Registro y cuota",
          description:
            "El centro completa unos datos básicos y paga una cuota anual.",
        },
        {
          title: "Responsables",
          description:
            "Se nombra a un profesor responsable y a un delegado de centro, el estudiante que coordina la actividad.",
        },
      ],
    },
    details: {
      heading: "Centros miembros",
      body: richText(
        p(
          "Ser centro miembro no obliga a acoger estudiantes de intercambio: las plazas para quienes vienen a España las ofrecen empresas y otras entidades. La universidad puede, además, ofrecer alguna práctica ella misma.",
        ),
        p(
          "La adjudicación de prácticas sigue el reglamento interno de IAESTE España, y cualquier estudiante del centro que cumpla los requisitos puede optar a una.",
        ),
      ),
    },
    stats: figures.es.world,
    faq: { heading: "Preguntas frecuentes de universidades" },
    cta: {
      heading: "¿Hablamos?",
      body: "Escríbenos y te explicamos cómo empezar.",
      button: contactLink("Contactar"),
    },
  },
};
