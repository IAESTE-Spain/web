import {
  committeesLink,
  contactLink,
  figures,
  interestForm,
} from "./page-parts";
import { p, richText, ul } from "./rich-text";

/** Students, companies and universities pages, in Spanish. See `pages-es.ts`. */
export const audiencesEs = {
  students: {
    seo: {
      title: "Prácticas en el extranjero para estudiantes",
      description:
        "Prácticas pagadas de 4 a 52 semanas en empresas y universidades de otros países. Te contamos qué hace falta, cuánto cuesta y cómo conseguir plaza.",
    },
    hero: {
      heading: "Haz tus prácticas en otro país",
      subheading:
        "Prácticas remuneradas en tu campo, de 4 a 52 semanas, en empresas, laboratorios y universidades de más de 100 países. La plaza te la ganas trabajando en tu comité.",
      primaryCta: interestForm("Quiero irme de prácticas"),
      secondaryCta: committeesLink("Encuentra tu comité"),
    },
    benefits: {
      heading: "Qué te llevas",
      intro:
        "IAESTE lleva desde 1948 completando los estudios técnicos con trabajo en el extranjero. Más de 374 000 estudiantes ya lo han hecho.",
      items: [
        {
          title: "Trabajo real en lo tuyo",
          description:
            "Un puesto técnico relacionado con tus estudios, con un supervisor asignado y tareas definidas de antemano en la oferta.",
        },
        {
          title: "Prácticas pagadas",
          description:
            "La empresa te paga una ayuda que cubre al menos alojamiento, comida y transporte local. El primer pago llega como máximo seis semanas después de empezar.",
        },
        {
          title: "Alguien te espera",
          description:
            "El comité de IAESTE del país de destino te busca alojamiento, te recoge a la llegada y te acompaña el primer día.",
        },
        {
          title: "Una red para siempre",
          description:
            "Estudiantes de más de 160 nacionalidades, programa social en destino y una red de antiguos alumnos en todo el mundo.",
        },
      ],
    },
    process: {
      heading: "Cómo funciona",
      intro:
        "Es un intercambio. Las prácticas que consigue tu comité en tu ciudad se cambian una por una por plazas en otros países, y el calendario es el mismo cada curso.",
      steps: [
        {
          title: "Entra en tu comité, en septiembre",
          description:
            "Apúntate en el comité de tu universidad y participa. Cuanto antes empieces, más puntos tendrás cuando se repartan las plazas.",
        },
        {
          title: "Tu comité consigue prácticas, de octubre a diciembre",
          description:
            "Buscáis empresas de vuestra ciudad que acojan a un estudiante extranjero. Las ofertas se entregan a mediados de diciembre.",
        },
        {
          title: "Intercambio y subasta, en enero y febrero",
          description:
            "En la conferencia anual de IAESTE, en enero, España cambia sus ofertas con los demás países. En febrero, la subasta nacional reparte las plazas entre los centros y tu comité decide quién elige primero.",
        },
        {
          title: "Candidatura y viaje, de marzo en adelante",
          description:
            "Preparas tu nominación en marzo. La empresa responde en unas semanas y, si te acepta, te vas normalmente entre junio y diciembre.",
        },
      ],
    },
    details: {
      heading: "Requisitos y condiciones",
      body: richText(
        ul([
          "Estar matriculado en un grado, máster o doctorado de un centro miembro de IAESTE España, o haber terminado hace menos de un año. La mayoría de las ofertas son de ingeniería, ciencias, arquitectura, informática y otras carreras técnicas.",
          "Cumplir lo que pide cada oferta. Muchas exigen dos cursos aprobados, un nivel de inglés y a veces otro idioma o una herramienta concreta.",
          "La cuota de estudiante es de 220 € y se paga al presentar la candidatura. Se devuelve entera si la empresa cancela por motivos ajenos a tu perfil, y la mitad si renuncias con al menos 45 días de antelación.",
          "Necesitas un seguro de viaje, salud y accidentes para toda la estancia. Recomendamos Swisscare. El viaje, el visado y el seguro los pagas tú.",
          "No contactes con la empresa hasta que te acepte. La candidatura va siempre a través de tu comité y de la plataforma de intercambio de IAESTE.",
        ]),
        p(
          "Cada comité fija el orden en que sus miembros eligen plaza según el trabajo hecho durante el curso. Pregunta en el tuyo cómo se cuentan los puntos.",
        ),
      ),
    },
    stats: figures.es.students,
    faq: { heading: "Preguntas frecuentes" },
    cta: {
      heading: "¿Te interesa?",
      body: "Déjanos tus datos y te ponemos en contacto con tu comité local.",
      button: interestForm("Quiero más información"),
    },
  },
  companies: {
    seo: {
      title: "Acoge a un estudiante extranjero en prácticas",
      description:
        "Ofrece unas prácticas y recibe a un estudiante técnico de otro país. Tú fijas el perfil y las fechas, y nosotros llevamos los trámites sin cobrarte.",
    },
    hero: {
      heading: "Incorpora talento internacional",
      subheading:
        "Acoge en tu empresa a un estudiante técnico de otro país. Tú defines el perfil y las fechas. IAESTE preselecciona, gestiona los trámites y se ocupa de la llegada y el alojamiento.",
      primaryCta: contactLink("Ofrecer una práctica"),
      secondaryCta: {
        label: "Escribir a office@iaeste.es",
        type: "external" as const,
        url: "mailto:office@iaeste.es",
      },
    },
    benefits: {
      heading: "Por qué IAESTE",
      intro:
        "Más de 3000 organizaciones acogen estudiantes IAESTE cada año. Para la empresa no hay coste de gestión.",
      items: [
        {
          title: "Perfil a medida",
          description:
            "Especialidad, nivel de estudios, idiomas, duración, fechas y las herramientas o técnicas que necesitas. Todo va en la oferta.",
        },
        {
          title: "Candidatos ya filtrados",
          description:
            "Los comités de IAESTE en el país de origen revisan expediente, idiomas y motivación antes de presentarte al candidato. Tú tomas la decisión final.",
        },
        {
          title: "Sin trámites de llegada",
          description:
            "El comité local de tu ciudad recoge al estudiante, le busca alojamiento, le ayuda con el visado si hace falta y organiza su programa social.",
        },
        {
          title: "Puedes contratarle después",
          description:
            "Si la práctica va bien, la empresa puede ofrecer un contrato al terminar. Es un acuerdo entre vosotros, fuera del programa.",
        },
      ],
    },
    process: {
      heading: "Cómo participar",
      steps: [
        {
          title: "Escríbenos",
          description:
            "Manda un correo a office@iaeste.es o a tu comité local más cercano. Las ofertas para el intercambio de enero se entregan a mediados de diciembre, aunque puedes ofrecer prácticas en cualquier momento del año.",
        },
        {
          title: "Rellena la oferta",
          description:
            "Campo y nivel de estudios, idiomas, duración, fechas, remuneración y tareas. Es el documento con el que los demás países presentan candidatos.",
        },
        {
          title: "Elige al candidato",
          description:
            "Recibes la candidatura entre marzo y abril, con currículum, expediente y carta de motivación. Si no encaja, pedimos una segunda.",
        },
        {
          title: "Recibe al estudiante",
          description:
            "Nosotros nos encargamos de su llegada. Tú le asignas un supervisor y tareas acordes con su formación.",
        },
      ],
    },
    details: {
      heading: "Condiciones para la empresa",
      body: richText(
        ul([
          "La gestión de IAESTE no tiene coste para la empresa.",
          "La empresa paga al estudiante al menos 800 € netos al mes, para cubrir su estancia en España, y se hace cargo de la Seguridad Social y el IRPF. El primer pago se hace como máximo seis semanas después de empezar.",
          "La duración va de 6 semanas a 12 meses y la fija la empresa. Los estudiantes de fuera del Espacio Económico Europeo suelen quedarse hasta 12 semanas.",
          "Las prácticas pueden empezar entre el 1 de junio y el 31 de mayo del año siguiente. La mayoría se hacen en verano.",
          "Cada estudiante tiene un supervisor asignado, una jornada de unas 8 horas y tareas acordes con su formación. No se aceptan tareas manuales ni restricciones por sexo.",
          "Al terminar, la empresa rellena un breve informe sobre la práctica.",
        ]),
      ),
    },
    sponsorship: {
      heading: "Entidades patrocinadoras",
      intro:
        "IAESTE España es una asociación sin ánimo de lucro que funciona con voluntarios. Si tu empresa quiere apoyarla como patrocinadora, escríbenos a office@iaeste.es.",
    },
    stats: figures.es.companies,
    faq: { heading: "Preguntas frecuentes de empresas" },
    cta: {
      heading: "¿Tienes una práctica que ofrecer?",
      body: "Cuéntanos qué tipo de prácticas tienes en mente y te mandamos el formulario de oferta.",
      button: contactLink("Contactar"),
    },
  },
  universities: {
    seo: {
      title: "Prácticas internacionales para tu alumnado",
      description:
        "Haz de tu escuela o facultad un centro miembro y tus estudiantes podrán optar a prácticas técnicas pagadas en más de 100 países. Así es el alta.",
    },
    hero: {
      heading: "Abre el mundo a tu alumnado",
      subheading:
        "Haz de tu escuela o facultad un centro miembro de IAESTE España. Tus estudiantes podrán optar a prácticas técnicas remuneradas en más de 100 países.",
      primaryCta: contactLink("Hacerse centro miembro"),
      secondaryCta: committeesLink("Ver comités locales"),
    },
    benefits: {
      heading: "Por qué ser centro miembro",
      items: [
        {
          title: "Prácticas en el extranjero",
          description:
            "Tus estudiantes trabajan en empresas, laboratorios y universidades de otros países, con supervisor, remuneración y un puesto acorde con lo que estudian.",
        },
        {
          title: "Internacionalización en casa",
          description:
            "Estudiantes de otros países hacen prácticas en empresas de tu ciudad y conviven con los tuyos. La UPV y la UMH reconocen el trabajo en IAESTE como créditos.",
        },
        {
          title: "Una red de 1000 universidades",
          description:
            "Contacto directo con instituciones y empresas de más de 70 países que llevan desde 1948 intercambiando estudiantes.",
        },
        {
          title: "Un comité que forma",
          description:
            "Los estudiantes del comité aprenden a negociar con empresas, gestionar trámites y organizar eventos. Muchos salen con su propia práctica.",
        },
      ],
    },
    process: {
      heading: "Cómo hacerse centro miembro",
      steps: [
        {
          title: "Solicitud",
          description:
            "Una carta a la Secretaría General de IAESTE España avalada por la secretaría académica del centro, con las especialidades que imparte, el profesor responsable y el delegado de centro.",
        },
        {
          title: "Aprobación y cuota",
          description:
            "La Comisión Permanente aprueba el alta. El centro paga una cuota anual, recibe un código de centro y sus ofertas cuentan desde ese momento.",
        },
        {
          title: "Primera campaña",
          description:
            "El comité consigue sus primeras ofertas antes de mediados de diciembre y participa en la subasta nacional de febrero.",
        },
      ],
    },
    details: {
      heading: "Centros miembros",
      body: richText(
        p(
          "Ser centro miembro no obliga a acoger estudiantes de intercambio. Las plazas para quienes vienen a España las ofrecen empresas y otras entidades, aunque un departamento universitario también puede ofrecer una práctica.",
        ),
        p(
          "El centro tiene voz y voto en la Asamblea General, que se reúne cada noviembre, y elige a su delegado. Las prácticas se reparten entre centros en la subasta nacional según las ofertas que cada uno aporta, y cualquier estudiante del centro que cumpla los requisitos puede optar a una.",
        ),
      ),
    },
    stats: figures.es.universities,
    faq: { heading: "Preguntas frecuentes de universidades" },
    cta: {
      heading: "¿Hablamos?",
      body: "Escríbenos y te explicamos los plazos de la campaña en curso. Si todavía no tenéis comité, os ayudamos a crear uno.",
      button: contactLink("Contactar"),
    },
  },
};
