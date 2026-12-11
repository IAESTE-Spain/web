import { audiencesEs } from "./audiences-es";
import { coconEs } from "./cocon";
import { committeesLink, figures, interestForm } from "./page-parts";
import { h, p, richText } from "./rich-text";

/**
 * Page copy in Spanish, the version editors start from. Sentence case, one
 * idea per sentence, and figures stated as our own.
 *
 * Images and the office address are the same in every language and live in
 * `page-slots.ts`.
 */

export const pagesEs = {
  home: {
    seo: {
      title: "Prácticas remuneradas en el extranjero",
      description:
        "Estudiantes que consiguen prácticas pagadas en más de 100 países para otros estudiantes. Entra en el comité de tu universidad o ayúdanos a crear uno.",
    },
    hero: {
      eyebrow: "Work · Experience · Discover",
      heading: "Prácticas remuneradas en el extranjero",
      subheading:
        "IAESTE consigue prácticas técnicas pagadas en más de 100 países para estudiantes de ingeniería, ciencias, arquitectura y otras carreras técnicas. En España lo hacen ocho comités locales de estudiantes voluntarios.",
      primaryCta: interestForm("Quiero irme de prácticas"),
      secondaryCta: committeesLink("Encuentra tu comité"),
    },
    audiences: {
      heading: "Para quién es IAESTE",
      intro:
        "Estudiantes, empresas y universidades. Cada uno entra por su puerta.",
      students: {
        title: "Estudiantes",
        body: "Prácticas pagadas de 4 a 52 semanas en empresas, laboratorios y universidades de otros países. La plaza te la ganas trabajando en tu comité.",
        linkLabel: "Cómo irte de prácticas",
      },
      companies: {
        title: "Empresas",
        body: "Acoge en tu empresa a un estudiante técnico de otro país. Tú fijas el perfil y las fechas. IAESTE preselecciona y se ocupa de la llegada.",
        linkLabel: "Acoger a un estudiante",
      },
      universities: {
        title: "Universidades",
        body: "Haz de tu escuela o facultad un centro miembro y tus estudiantes podrán optar a prácticas en todo el mundo.",
        linkLabel: "Hacerse centro miembro",
      },
    },
    about: {
      heading: "Una plaza aquí es una plaza fuera",
      intro:
        "IAESTE no es una bolsa de empleo. Cada práctica que un comité consigue en su ciudad para un estudiante extranjero se cambia, una por una, por una práctica en otro país para un estudiante de aquí. Así funciona desde 1948.",
      linkLabel: "Conoce IAESTE España",
    },
    stats: figures.es.home,
    experiences: {
      heading: "Experiencias",
      intro: "Quienes lo han vivido lo cuentan en primera persona.",
    },
    events: {
      heading: "Próximos eventos",
      intro:
        "Charlas, sesiones informativas y actividades de los comités locales.",
    },
    network: {
      heading: "Ocho comités en toda España",
      intro:
        "Cada comité local es un grupo de estudiantes de tu universidad. Consiguen empresas, reciben a quienes llegan y deciden quién se va. Si en tu campus no hay ninguno, te ayudamos a fundarlo.",
    },
    cta: {
      heading: "Empieza por tu comité",
      body: "Cuéntanos dónde estudias y te decimos cómo participar desde tu universidad.",
      button: interestForm("Quiero más información"),
    },
  },
  about: {
    seo: {
      title: "Quiénes somos y qué hacemos",
      description:
        "Somos una asociación de estudiantes voluntarios que consigue prácticas pagadas en otros países, y España forma parte de la red desde 1951.",
    },
    hero: {
      heading: "Sobre IAESTE España",
      subheading:
        "Somos el Comité Español para el Intercambio de Estudiantes Técnicos, miembro de IAESTE desde 1951. Estudiantes voluntarios que consiguen prácticas para otros estudiantes.",
    },
    whoWeAre: {
      heading: "Quiénes somos",
      body: richText(
        p(
          "IAESTE, la International Association for the Exchange of Students for Technical Experience, es una asociación internacional sin ánimo de lucro con sede en Luxemburgo y estatus consultivo ante el Consejo Económico y Social de Naciones Unidas y la UNESCO. Organiza prácticas remuneradas en más de 100 países para estudiantes de carreras técnicas y científicas.",
        ),
        p(
          "En España, IAESTE es una asociación de estudiantes. Sus miembros son escuelas y facultades de todo el país, organizadas en comités locales y delegaciones regionales, con una Secretaría General en la Universitat Politècnica de València. Entramos en la red en 1951. Al principio solo participaban las escuelas de Ingeniería Industrial de Madrid y Barcelona.",
        ),
        h("h3", "Qué hacemos"),
        p(
          "Cada curso conseguimos prácticas en empresas españolas para estudiantes de otros países, las intercambiamos en la conferencia anual de IAESTE y repartimos las plazas que traemos entre nuestros estudiantes. Alrededor de 60 estudiantes salen de España cada año, y otros tantos llegan a hacer prácticas aquí.",
        ),
        p(
          "Todo lo mueven unos 300 voluntarios. Hablan con empresas, tramitan candidaturas, recogen a los estudiantes que llegan, les buscan alojamiento y organizan su programa social. Es trabajo real, y es también la forma de ganarse una plaza.",
        ),
      ),
    },
    milestones: [
      {
        year: 1948,
        title: "Nace IAESTE",
        description:
          "Diez países europeos la fundan en enero de 1948 en el Imperial College de Londres, a iniciativa de James Newby, responsable del comité de trabajo vacacional del college.",
      },
      {
        year: 1951,
        title: "España se une",
        description:
          "El Comité Español para el Intercambio de Estudiantes Técnicos entra en IAESTE. Empiezan las escuelas de Ingeniería Industrial de Madrid y Barcelona, y Bilbao se organiza el mismo año.",
      },
      {
        year: 1959,
        title: "Salto fuera de Europa",
        description:
          "Con una ayuda de la UNESCO, IAESTE llega a Asia, Sudamérica y África.",
      },
      {
        year: 1981,
        title: "Delegaciones regionales",
        description:
          "IAESTE Catalunya se constituye como la primera delegación con un modelo descentralizado. Valencia se organiza como federación en 1986 y Andalucía funda su comité en Málaga en 1993.",
      },
      {
        year: 1985,
        title: "200 000 estudiantes",
        description:
          "IAESTE celebra su estudiante número 200 000 durante el Año Internacional de la Juventud de Naciones Unidas.",
      },
      {
        year: 2005,
        title: "Asociación en Luxemburgo",
        description:
          "IAESTE se registra como asociación sin ánimo de lucro con sede en Luxemburgo.",
      },
      {
        year: 2020,
        title: "Prácticas remotas",
        description:
          "IAESTE abre las prácticas remotas y, desde 2021, admite a estudiantes de países sin comité.",
      },
    ],
    stats: figures.es.about,
    mission: {
      heading: "Misión",
      body: "Promover el entendimiento internacional, la cooperación y la confianza entre estudiantes, instituciones académicas, empresas y la sociedad. Gestionar un programa de prácticas de calidad entre los países miembros. Actuar con independencia del origen, la cultura, el sexo, la orientación sexual, la identidad o expresión de género, las creencias y la discapacidad.",
    },
    vision: {
      heading: "Visión",
      body: "Tendemos puentes entre todas las culturas a través de la experiencia técnica.",
    },
    values: {
      heading: "Valores",
      intro:
        "Dar a los estudiantes experiencia técnica relacionada con sus estudios, ofrecer a las empresas personas preparadas y motivadas, y enriquecer a quien viaja y a quien acoge. Cinco valores guían el trabajo de todos los comités.",
      items: [
        {
          title: "Confianza",
          description:
            "Entre países, comités, empresas y estudiantes. Todo el intercambio se apoya en ella.",
        },
        {
          title: "Compromiso",
          description:
            "Con el estudiante que llega y con la empresa que lo acoge.",
        },
        {
          title: "Diversidad",
          description: "Estudiantes de más de 160 nacionalidades.",
        },
        {
          title: "Crecimiento",
          description:
            "Profesional y personal, para quien viaja y para quien organiza.",
        },
        {
          title: "Amistad",
          description: "La red que queda cuando termina la práctica.",
        },
      ],
    },
    team: {
      heading: "Equipo",
      intro:
        "Las personas que coordinan IAESTE España desde la Secretaría General y las delegaciones.",
    },
  },
  ...audiencesEs,
  join: {
    hero: {
      heading: "Participa en IAESTE",
      subheading:
        "Únete al comité de tu universidad o funda uno nuevo. Aquí se aprende haciendo, y el trabajo que haces es lo que te da derecho a una plaza.",
      primaryCta: committeesLink("Encuentra tu comité"),
      secondaryCta: interestForm("No hay comité en mi universidad"),
    },
    volunteer: {
      heading: "Hazte voluntario",
      intro:
        "Un comité local es un grupo de estudiantes que hace funcionar el intercambio en su ciudad. Hay trabajo para todos los perfiles, y cada año la asociación se reúne en la Asamblea General de noviembre y en la conferencia internacional de enero.",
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
    startCommittee: {
      heading: "Funda un comité",
      intro:
        "Si tu escuela o facultad no es centro miembro, te ayudamos a ponerlo en marcha.",
      steps: [
        {
          title: "Escríbenos",
          description:
            "Déjanos tus datos o escribe a office@iaeste.es. Te contamos los plazos de la campaña en curso y la cuota de centro.",
        },
        {
          title: "Habla con tu universidad",
          description:
            "El centro solicita el alta a la Secretaría General con una carta avalada por su secretaría académica. Hacen falta un profesor responsable y un delegado de centro, el estudiante que coordina el día a día.",
        },
        {
          title: "Consigue las primeras empresas",
          description:
            "Las ofertas se entregan a mediados de diciembre. Cada práctica que consigas en tu ciudad es una plaza en el extranjero para tu comité.",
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
  cocon: coconEs,
  contact: {
    seo: {
      title: "Contacta con nosotros",
      description:
        "Escríbenos si quieres irte de prácticas, acoger a un estudiante en tu empresa o crear un comité en tu universidad. Tenemos la oficina en Valencia.",
    },
    hero: {
      heading: "Contacto",
      subheading:
        "Si eres estudiante, tu comité local es el mejor punto de partida. Para todo lo demás, escribe a la Secretaría General.",
    },
    channels: [
      {
        label: "Empresas y patrocinio",
        email: "office@iaeste.es",
        description:
          "Ofrecer una práctica en tu empresa o colaborar con IAESTE España.",
      },
      {
        label: "Universidades",
        email: "office@iaeste.es",
        description: "Hacerse centro miembro o fundar un comité.",
      },
      {
        label: "Otras consultas",
        email: "office@iaeste.es",
        description:
          "Secretaría General de IAESTE España, en la Universitat Politècnica de València. Teléfono +34 963 699 480.",
      },
    ],
    form: {
      heading: "Escríbenos",
      intro: "Te respondemos lo antes posible.",
    },
  },
};

export type PageCopy = typeof pagesEs;
