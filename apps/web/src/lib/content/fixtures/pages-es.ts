import type { GlobalPageKey, StaticPage } from "../types";
import { p, rich, ul } from "./helpers";

type Draft = Omit<StaticPage, "key" | "updatedAt">;

const HERO_ALT = "Fondo decorativo azul marino con el emblema de IAESTE";
const hero = (n: number) => ({
  url: `/images/placeholder-hero-${String(n)}.jpg`,
  alt: HERO_ALT,
  width: 2400,
  height: 1350,
});

/** Development fixtures for the fixed pages, in Spanish. */
export const pagesEs: Record<GlobalPageKey, Draft> = {
  about: {
    title: "Sobre IAESTE España",
    lead: "Somos el Comité Español para el Intercambio de Estudiantes Técnicos, miembro de IAESTE desde 1951. Estudiantes voluntarios que consiguen prácticas para otros estudiantes.",
    heroImage: hero(3),
    sections: [
      {
        id: "who",
        heading: "Quiénes somos",
        body: rich(
          p(
            "IAESTE, la International Association for the Exchange of Students for Technical Experience, es una asociación internacional sin ánimo de lucro con sede en Luxemburgo y estatus consultivo ante el Consejo Económico y Social de Naciones Unidas y la UNESCO. Organiza prácticas remuneradas en más de 100 países para estudiantes de carreras técnicas y científicas.",
          ),
          p(
            "En España, IAESTE es una asociación de estudiantes. Sus miembros son escuelas y facultades de todo el país, organizadas en comités locales y delegaciones regionales, con una Secretaría General en la Universitat Politècnica de València. Entramos en la red en 1951. Al principio solo participaban las escuelas de Ingeniería Industrial de Madrid y Barcelona.",
          ),
        ),
      },
      {
        id: "what",
        heading: "Qué hacemos",
        body: rich(
          p(
            "Cada curso conseguimos prácticas en empresas españolas para estudiantes de otros países, las intercambiamos en la conferencia anual de IAESTE y repartimos las plazas que traemos entre nuestros estudiantes. Alrededor de 60 estudiantes salen de España cada año, y otros tantos llegan a hacer prácticas aquí.",
          ),
          p(
            "Todo lo mueven unos 300 voluntarios. Hablan con empresas, tramitan candidaturas, recogen a los estudiantes que llegan, les buscan alojamiento y organizan su programa social. Es trabajo real, y es también la forma de ganarse una plaza.",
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
        kind: "list",
        id: "history",
        heading: "Historia",
        style: "timeline",
        items: [
          {
            label: "1948",
            title: "Nace IAESTE",
            description:
              "Diez países europeos la fundan en enero de 1948 en el Imperial College de Londres, a iniciativa de James Newby.",
          },
          {
            label: "1951",
            title: "España se une",
            description:
              "Empiezan las escuelas de Ingeniería Industrial de Madrid y Barcelona, y Bilbao se organiza el mismo año.",
          },
          {
            label: "1959",
            title: "Salto fuera de Europa",
            description:
              "Con una ayuda de la UNESCO, IAESTE llega a Asia, Sudamérica y África.",
          },
          {
            label: "1981",
            title: "Delegaciones regionales",
            description:
              "Cataluña es la primera delegación. Valencia se organiza como federación en 1986 y Andalucía funda su comité en Málaga en 1993.",
          },
          {
            label: "2005",
            title: "Asociación en Luxemburgo",
            description:
              "IAESTE se registra como asociación sin ánimo de lucro con sede en Luxemburgo.",
          },
          {
            label: "2020",
            title: "Prácticas remotas",
            description:
              "IAESTE abre las prácticas remotas y, desde 2021, admite a estudiantes de países sin comité.",
          },
        ],
      },
      {
        id: "values",
        heading: "Misión, visión y valores",
        body: rich(
          p(
            "Promover el entendimiento internacional, la cooperación y la confianza entre estudiantes, instituciones académicas, empresas y la sociedad. Gestionar un programa de prácticas de calidad entre los países miembros. Actuar con independencia del origen, la cultura, el sexo, la orientación sexual, la identidad o expresión de género, las creencias y la discapacidad.",
          ),
          p(
            "Tendemos puentes entre todas las culturas a través de la experiencia técnica. Cinco valores guían el trabajo de todos los comités: confianza, compromiso, diversidad, crecimiento y amistad.",
          ),
        ),
      },
    ],
  },
  students: {
    title: "Haz tus prácticas en otro país",
    lead: "Prácticas remuneradas en tu campo, de 4 a 52 semanas, en empresas, laboratorios y universidades de más de 100 países. La plaza te la ganas trabajando en tu comité.",
    heroImage: hero(4),
    cta: { label: "Encuentra tu comité", href: "/committees" },
    sections: [
      {
        kind: "list",
        id: "offer",
        heading: "Qué te llevas",
        intro:
          "IAESTE lleva desde 1948 completando los estudios técnicos con trabajo en el extranjero. Más de 374 000 estudiantes ya lo han hecho.",
        style: "cards",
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
      {
        kind: "list",
        id: "how",
        heading: "Cómo funciona",
        intro:
          "Es un intercambio. Las prácticas que consigue tu comité en tu ciudad se cambian una por una por plazas en otros países, y el calendario es el mismo cada curso.",
        style: "steps",
        items: [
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
      {
        id: "details",
        heading: "Requisitos y condiciones",
        body: rich(
          ul(
            "Estar matriculado en un grado, máster o doctorado de un centro miembro de IAESTE España, o haber terminado hace menos de un año. La mayoría de las ofertas son de ingeniería, ciencias, arquitectura, informática y otras carreras técnicas.",
            "Cumplir lo que pide cada oferta. Muchas exigen dos cursos aprobados, un nivel de inglés y a veces otro idioma o una herramienta concreta.",
            "La cuota de estudiante es de 220 € (320 € si tu centro no es miembro) y se paga al presentar la candidatura. Se devuelve entera si la empresa cancela por motivos ajenos a tu perfil, y la mitad si renuncias con al menos 45 días de antelación.",
            "Necesitas un seguro de viaje, salud y accidentes para toda la estancia. Recomendamos Swisscare. El viaje, el visado y el seguro los pagas tú.",
            "No contactes con la empresa hasta que te acepte. La candidatura va siempre a través de tu comité y de la plataforma de intercambio de IAESTE.",
          ),
          p(
            "Cada comité fija el orden en que sus miembros eligen plaza según el trabajo hecho durante el curso. Pregunta en el tuyo cómo se cuentan los puntos.",
          ),
        ),
      },
    ],
  },
  companies: {
    title: "Incorpora talento internacional",
    lead: "Acoge en tu empresa a un estudiante técnico de otro país. Tú defines el perfil y las fechas. IAESTE preselecciona, gestiona los trámites y se ocupa de la llegada y el alojamiento.",
    heroImage: hero(5),
    cta: { label: "Escribir a IAESTE", href: "mailto:office@iaeste.es" },
    sections: [
      {
        kind: "list",
        id: "why",
        heading: "Por qué IAESTE",
        intro:
          "Más de 3000 organizaciones acogen estudiantes IAESTE cada año. Para la empresa no hay coste de gestión.",
        style: "cards",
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
      {
        kind: "list",
        id: "how",
        heading: "Cómo participar",
        style: "steps",
        items: [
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
      {
        id: "conditions",
        heading: "Condiciones para la empresa",
        body: rich(
          ul(
            "La gestión de IAESTE no tiene coste para la empresa.",
            "La empresa paga al estudiante al menos 800 € netos al mes, para cubrir su estancia en España, y se hace cargo de la Seguridad Social y el IRPF. El primer pago se hace como máximo seis semanas después de empezar.",
            "La duración va de 6 semanas a 12 meses y la fija la empresa. Los estudiantes de fuera del Espacio Económico Europeo suelen quedarse hasta 12 semanas.",
            "Las prácticas pueden empezar entre el 1 de junio y el 31 de mayo del año siguiente. La mayoría se hacen en verano.",
            "Cada estudiante tiene un supervisor asignado, una jornada de unas 8 horas y tareas acordes con su formación. No se aceptan tareas manuales ni restricciones por sexo.",
            "Al terminar, la empresa rellena un breve informe sobre la práctica.",
          ),
        ),
      },
    ],
  },
  universities: {
    title: "Abre el mundo a tu alumnado",
    lead: "Haz de tu escuela o facultad un centro miembro de IAESTE España. Tus estudiantes podrán optar a prácticas técnicas remuneradas en más de 100 países.",
    heroImage: hero(5),
    cta: { label: "Contactar", href: "/contact" },
    sections: [
      {
        kind: "list",
        id: "offer",
        heading: "Por qué ser centro miembro",
        style: "cards",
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
      {
        kind: "list",
        id: "how",
        heading: "Cómo hacerse centro miembro",
        style: "steps",
        items: [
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
      {
        id: "details",
        heading: "Centros miembros",
        body: rich(
          p(
            "Ser centro miembro no obliga a acoger estudiantes de intercambio. Las plazas para quienes vienen a España las ofrecen empresas y otras entidades, aunque un departamento universitario también puede ofrecer una práctica.",
          ),
          p(
            "El centro tiene voz y voto en la Asamblea General, que se reúne cada noviembre, y elige a su delegado. Las prácticas se reparten entre centros en la subasta nacional según las ofertas que cada uno aporta, y cualquier estudiante del centro que cumpla los requisitos puede optar a una.",
          ),
        ),
      },
    ],
  },
  "get-involved": {
    title: "Participa en IAESTE",
    lead: "Únete al comité de tu universidad o funda uno nuevo. Aquí se aprende haciendo, y el trabajo que haces es lo que te da derecho a una plaza.",
    heroImage: hero(4),
    sections: [
      {
        kind: "list",
        id: "join",
        heading: "Hazte voluntario",
        intro:
          "Un comité local es un grupo de estudiantes que hace funcionar el intercambio en su ciudad. Hay trabajo para todos los perfiles.",
        style: "cards",
        items: [
          {
            title: "Empresas",
            description:
              "Buscas empresas de tu ciudad y las convences para acoger a un estudiante extranjero. Cada oferta que consigues es una plaza fuera para tu comité.",
          },
          {
            title: "Recepción",
            description:
              "Recoges a quien llega, le ayudas con el alojamiento y le acompañas el primer día de trabajo.",
          },
          {
            title: "Eventos y programa social",
            description:
              "Organizas las actividades para los estudiantes que están de prácticas en tu ciudad y las sesiones informativas en tu universidad.",
          },
          {
            title: "Marketing, finanzas y tecnología",
            description:
              "Redes sociales, cuentas, web y las herramientas del comité. Lo que aprendes aquí sale en tu currículum.",
          },
        ],
      },
      {
        kind: "list",
        id: "found",
        heading: "Funda un comité",
        intro:
          "Si tu escuela o facultad no es centro miembro, te ayudamos a ponerlo en marcha.",
        style: "steps",
        items: [
          {
            title: "Escríbenos",
            description:
              "Déjanos tus datos o escribe a office@iaeste.es. Te contamos los plazos de la campaña en curso y la cuota de centro.",
          },
          {
            title: "Habla con tu universidad",
            description:
              "El centro solicita el alta a la Secretaría General con una carta avalada por su secretaría académica. Hacen falta un profesor responsable y un delegado de centro.",
          },
          {
            title: "Consigue las primeras empresas",
            description:
              "Las ofertas se entregan a mediados de diciembre. Cada práctica que consigas en tu ciudad es una plaza en el extranjero para tu comité.",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contacto",
    lead: "Si eres estudiante, tu comité local es el mejor punto de partida. Para todo lo demás, escribe a la Secretaría General.",
    sections: [],
  },
  privacy: {
    title: "Privacidad",
    lead: "Cómo trata IAESTE España los datos personales.",
    heroImage: hero(3),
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
