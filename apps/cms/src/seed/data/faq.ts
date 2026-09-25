/**
 * Frequently asked questions, adapted from the old iaeste.es FAQ page
 * (https://iaeste.es/faq/ and /en/faq/, checked 2026-09-25). Wording is
 * tightened and typos fixed. Figures that change from year to year (fees,
 * minimum pay) are kept but framed as the last published value, and the
 * country count points to iaeste.org instead of repeating an old number.
 */
export interface FaqSeed {
  category: "students" | "companies" | "universities" | "general";
  question: { es: string; en: string };
  answer: { es: string[]; en: string[] };
}

export const faqs: FaqSeed[] = [
  // Students
  {
    category: "students",
    question: {
      es: "¿Cuánto duran las prácticas?",
      en: "How long do the internships last?",
    },
    answer: {
      es: ["Depende de la oferta: desde 6 semanas hasta un año."],
      en: ["It depends on the offer: from 6 weeks to a year."],
    },
  },
  {
    category: "students",
    question: {
      es: "¿A qué países puedo ir?",
      en: "Which countries can I go to?",
    },
    answer: {
      es: [
        "IAESTE no es solo Europa: hay países miembros en todos los continentes. La lista actualizada está en iaeste.org/countries.",
      ],
      en: [
        "IAESTE is not just Europe: there are member countries on every continent. The current list is at iaeste.org/countries.",
      ],
    },
  },
  {
    category: "students",
    question: {
      es: "¿Las prácticas están pagadas?",
      en: "Are the internships paid?",
    },
    answer: {
      es: [
        "Sí, todas. La remuneración depende del nivel de vida del país y cubre como mínimo el alojamiento, la manutención y el transporte local.",
      ],
      en: [
        "Yes, all of them. The pay depends on the cost of living in the country and covers at least accommodation, food and local transport.",
      ],
    },
  },
  {
    category: "students",
    question: {
      es: "¿Qué pasa cuando llego?",
      en: "What happens when I arrive?",
    },
    answer: {
      es: [
        "No vas a estar solo. Normalmente, miembros de IAESTE del país de destino te recogen en el aeropuerto o la estación, te ayudan con el alojamiento si lo pides y te acompañan el primer día al trabajo.",
        "Una vez aceptado, puedes escribir al comité local de destino para resolver cualquier duda.",
      ],
      en: [
        "You will not be on your own. Usually IAESTE members in the host country pick you up at the airport or station, help with accommodation if you ask, and take you to work on your first day.",
        "Once you are accepted, you can write to the host local committee with any questions.",
      ],
    },
  },
  {
    category: "students",
    question: {
      es: "¿Cuánto cuesta participar?",
      en: "How much does it cost?",
    },
    answer: {
      es: [
        "Si te aceptan en una práctica, la gestión de la documentación tiene un coste para el estudiante. La última cifra publicada era de 220 € (320 € para centros no asociados al programa). Tu comité local te confirma el importe vigente.",
      ],
      en: [
        "If you are accepted for an internship, processing the paperwork has a fee for the student. The last published figure was €220 (€320 for schools that are not members of the programme). Your local committee will confirm the current amount.",
      ],
    },
  },
  {
    category: "students",
    question: {
      es: "¿Qué tengo que hacer para conseguir una práctica?",
      en: "What do I need to do to get an internship?",
    },
    answer: {
      es: [
        "El programa es un intercambio: tu comité local consigue prácticas en empresas de tu ciudad para estudiantes extranjeros, y esas plazas se intercambian por prácticas en otros países. Cuantas más empresas se consigan en tu ciudad, más estudiantes de allí pueden irse.",
        "Cada comité fija sus propios criterios para decidir el orden en que sus socios eligen práctica, normalmente según el trabajo hecho para la asociación. Pregunta en el tuyo.",
      ],
      en: [
        "The programme is an exchange: your local committee finds internships in companies in your city for foreign students, and those places are traded for internships abroad. The more companies your city secures, the more of its students can go.",
        "Each committee sets its own criteria for the order in which members choose an internship, usually based on the work they have done for the association. Ask yours.",
      ],
    },
  },
  {
    category: "students",
    question: { es: "¿Cómo me apunto?", en: "How do I sign up?" },
    answer: {
      es: [
        "Escribe a tu comité local o a la delegación IAESTE de tu centro y te explicarán los pasos. Si tu universidad no tiene comité, déjanos tus datos y te avisamos.",
      ],
      en: [
        "Write to your local committee or to the IAESTE delegation at your school and they will explain the steps. If your university has no committee, leave your details and we will get in touch.",
      ],
    },
  },
  {
    category: "students",
    question: {
      es: "¿Cómo contacto con mi comité?",
      en: "How do I contact my committee?",
    },
    answer: {
      es: [
        "En la página de comités locales tienes el mapa con el correo y las redes de cada uno. Para cualquier otra consulta, escribe a office@iaeste.es.",
      ],
      en: [
        "The local committees page has a map with each committee's email and social profiles. For anything else, write to office@iaeste.es.",
      ],
    },
  },
  // Companies
  {
    category: "companies",
    question: {
      es: "¿Cuánto duran las prácticas?",
      en: "How long do the internships last?",
    },
    answer: {
      es: ["Lo decide la empresa. Suelen durar entre tres y dieciocho meses."],
      en: [
        "The company decides. They usually last between three and eighteen months.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Podemos elegir entre varios estudiantes?",
      en: "Can we choose between several students?",
    },
    answer: {
      es: [
        "Solo tenéis que definir el perfil que necesitáis. IAESTE hace la selección y os presenta a la persona que mejor encaja.",
      ],
      en: [
        "You only need to define the profile you need. IAESTE does the selection and presents the candidate who fits best.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Qué podemos especificar en el perfil?",
      en: "What can we specify in the profile?",
    },
    answer: {
      es: [
        "El campo y el nivel de estudios, requisitos concretos (lenguajes de programación, herramientas, competencias) y el nivel de idiomas. Hay casi 20 disciplinas generales y muchos campos de estudio.",
      ],
      en: [
        "Field and level of study, specific requirements (programming languages, tools, skills) and language level. There are almost 20 general disciplines and many fields of study.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Tiene algún coste para la empresa?",
      en: "Does it cost the company anything?",
    },
    answer: {
      es: [
        "IAESTE actúa como intermediario y la gestión no tiene coste para la empresa.",
        "La empresa paga al estudiante una remuneración que cubra su estancia en España (la última cifra mínima publicada era de 800 € netos al mes) y se hace cargo de la Seguridad Social y el IRPF correspondientes.",
      ],
      en: [
        "IAESTE acts as an intermediary and charges the company nothing for its work.",
        "The company pays the student enough to cover their stay in Spain (the last published minimum was €800 net a month) and covers the corresponding social security and income tax.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Cuándo podemos ofrecer prácticas?",
      en: "When can we offer an internship?",
    },
    answer: {
      es: [
        "Cuando os convenga. Hay más estudiantes disponibles en verano y a principios de año.",
      ],
      en: [
        "Whenever suits you. More students are available in summer and at the start of the year.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Podemos contratar al estudiante al terminar?",
      en: "Can we hire the student afterwards?",
    },
    answer: {
      es: [
        "Sí. Es un acuerdo entre la empresa y el estudiante y sigue el proceso de contratación habitual, fuera del programa de IAESTE.",
      ],
      en: [
        "Yes. It is an agreement between the company and the student and follows your usual hiring process, outside the IAESTE programme.",
      ],
    },
  },
  // Universities
  {
    category: "universities",
    question: {
      es: "¿Cómo se hace una universidad centro miembro?",
      en: "How does a university become a member school?",
    },
    answer: {
      es: [
        "Se solicita al Secretariado Nacional. Hay que completar unos datos básicos de registro y pagar una cuota anual de centro, y nombrar a un profesor responsable y a un delegado de centro, el estudiante que coordina la actividad de IAESTE en el centro.",
      ],
      en: [
        "Apply to the National Secretariat. The school fills in basic registration details, pays an annual membership fee and names a responsible lecturer and a school delegate, the student who coordinates IAESTE activity there.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿A qué países suelen ir los estudiantes?",
      en: "Which countries do students usually go to?",
    },
    answer: {
      es: [
        "Destinos habituales son Alemania, Suiza o Polonia, pero también hay prácticas en India, Brasil, Tailandia y muchos otros países. Pueden ser en empresas, centros de investigación o universidades.",
      ],
      en: [
        "Common destinations include Germany, Switzerland and Poland, but there are also internships in India, Brazil, Thailand and many other countries, in companies, research centres or universities.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Mi centro tiene que acoger estudiantes de intercambio?",
      en: "Does my school have to host exchange students?",
    },
    answer: {
      es: [
        "No. Las plazas para estudiantes que vienen a España las ofrecen empresas y otras entidades. Aun así, la universidad puede apoyar el programa ofreciendo alguna práctica ella misma.",
      ],
      en: [
        "No. Places for students coming to Spain are offered by companies and other organisations. The university can still support the programme by offering an internship itself.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Los estudiantes necesitan un seguro?",
      en: "Do students need insurance?",
    },
    answer: {
      es: [
        "Sí. Toda práctica con IAESTE exige que el estudiante contrate un seguro que cubra la estancia completa.",
      ],
      en: [
        "Yes. Every IAESTE internship requires the student to take out insurance covering the whole stay.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Cómo se adjudican las prácticas?",
      en: "How are internships allocated?",
    },
    answer: {
      es: [
        "El procedimiento está en el reglamento interno de IAESTE España. Cualquier estudiante del centro que cumpla los requisitos puede optar a una práctica.",
      ],
      en: [
        "The procedure is set out in IAESTE Spain's internal rules. Any student at the school who meets the requirements can apply.",
      ],
    },
  },
];
