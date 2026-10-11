import { studentFaqs } from "./faq-students";

/**
 * Frequently asked questions, in Spanish, English and Catalan. Student
 * questions live in `faq-students.ts`. Each answer is one or
 * more paragraphs. Figures that the association revises from year to year
 * (the student fee, the minimum pay in Spain) are the ones in force.
 */
export interface FaqSeed {
  category: "students" | "companies" | "universities" | "general";
  question: { es: string; en: string; ca: string };
  answer: { es: string[]; en: string[]; ca: string[] };
}

export const faqs: FaqSeed[] = [
  ...studentFaqs,
  // Companies
  {
    category: "companies",
    question: {
      es: "¿Cuánto dura una práctica?",
      en: "How long does an internship last?",
      ca: "Quant duren les pràctiques?",
    },
    answer: {
      es: [
        "De 6 semanas a 12 meses. La empresa fija la duración en la oferta. Los estudiantes de fuera del Espacio Económico Europeo suelen quedarse hasta 12 semanas. Lo más habitual son dos o tres meses en verano.",
      ],
      en: [
        "From 6 weeks to 12 months. The company sets the length in the offer. Students from outside the European Economic Area usually stay up to 12 weeks. Two or three months in summer is the most common.",
      ],
      ca: [
        "De 6 setmanes a 12 mesos. L'empresa fixa la durada a l'oferta. Els estudiants de fora de l'Espai Econòmic Europeu solen quedar-se fins a 12 setmanes. El més habitual són dos o tres mesos a l'estiu.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Podemos elegir entre varios estudiantes?",
      en: "Can we choose between several students?",
      ca: "Podem triar entre diversos estudiants?",
    },
    answer: {
      es: [
        "Definís el perfil y IAESTE os presenta al candidato que mejor encaja, ya filtrado por su comité de origen. Vosotros decidís. Si no encaja, pedimos una segunda candidatura al mismo país. Podéis hacer una entrevista si queréis.",
      ],
      en: [
        "You define the profile and IAESTE presents the candidate who fits best, already screened by their home committee. You decide. If they do not fit, we ask the same country for a second application. You can interview them if you wish.",
      ],
      ca: [
        "Definiu el perfil i IAESTE us presenta el candidat que hi encaixa millor, ja filtrat pel seu comitè d'origen. Vosaltres decidiu. Si no hi encaixa, demanem una segona candidatura al mateix país. Podeu fer-li una entrevista si voleu.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Qué podemos especificar en el perfil?",
      en: "What can we specify in the profile?",
      ca: "Què podem especificar al perfil?",
    },
    answer: {
      es: [
        "Campo y nivel de estudios, idiomas y su nivel, duración y fechas, remuneración, tareas y requisitos técnicos como programas, lenguajes o técnicas de laboratorio. Hay casi 50 especialidades reconocidas.",
      ],
      en: [
        "Field and level of study, languages and their level, duration and dates, pay, tasks and technical requirements such as software, programming languages or lab techniques. There are almost 50 recognised fields.",
      ],
      ca: [
        "Camp i nivell d'estudis, idiomes i el seu nivell, durada i dates, remuneració, tasques i requisits tècnics com ara programes, llenguatges o tècniques de laboratori. Hi ha gairebé 50 especialitats reconegudes.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Tiene algún coste para la empresa?",
      en: "Does it cost the company anything?",
      ca: "Té algun cost per a l'empresa?",
    },
    answer: {
      es: [
        "No. IAESTE no cobra a la empresa por la gestión.",
        "La empresa paga al estudiante al menos 800 € netos al mes y se hace cargo de la Seguridad Social y el IRPF.",
      ],
      en: [
        "No. IAESTE charges the company nothing for its work.",
        "The company pays the student at least 800 € net a month and covers social security and income tax.",
      ],
      ca: [
        "No. IAESTE no cobra res a l'empresa per la gestió.",
        "L'empresa paga a l'estudiant almenys 800 € nets al mes i es fa càrrec de la Seguretat Social i l'IRPF.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Cuándo podemos ofrecer prácticas?",
      en: "When can we offer an internship?",
      ca: "Quan podem oferir pràctiques?",
    },
    answer: {
      es: [
        "En cualquier momento. Las ofertas entregadas antes de mediados de diciembre entran en el intercambio de enero, y los candidatos llegan entre marzo y abril. Las prácticas pueden empezar entre el 1 de junio y el 31 de mayo del año siguiente.",
      ],
      en: [
        "At any time. Offers handed in before mid-December go into the January exchange, and candidates arrive between March and April. Internships can start between 1 June and 31 May of the following year.",
      ],
      ca: [
        "En qualsevol moment. Les ofertes lliurades abans de mitjan desembre entren a l'intercanvi de gener, i els candidats arriben entre març i abril. Les pràctiques poden començar entre l'1 de juny i el 31 de maig de l'any següent.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Qué compromisos asume la empresa?",
      en: "What does the company commit to?",
      ca: "Quins compromisos assumeix l'empresa?",
    },
    answer: {
      es: [
        "Aceptar a un estudiante que cumpla la oferta, asignarle un supervisor y tareas acordes con su formación, pagarle lo indicado en la oferta y rellenar un breve informe al terminar.",
      ],
      en: [
        "To accept a student who meets the offer, assign them a supervisor and tasks that match their training, pay what the offer states and fill in a short report at the end.",
      ],
      ca: [
        "Acceptar un estudiant que s'ajusti a l'oferta, assignar-li un supervisor i tasques d'acord amb la seva formació, pagar-li el que indica l'oferta i omplir un breu informe en acabar.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Podemos contratar al estudiante al terminar?",
      en: "Can we hire the student afterwards?",
      ca: "Podem contractar l'estudiant quan acabi?",
    },
    answer: {
      es: [
        "Sí. Es un acuerdo entre la empresa y el estudiante, con el proceso de contratación habitual, fuera del programa de IAESTE.",
      ],
      en: [
        "Yes. It is an agreement between the company and the student, through your usual hiring process, outside the IAESTE programme.",
      ],
      ca: [
        "Sí. És un acord entre l'empresa i l'estudiant, amb el procés de contractació habitual, fora del programa d'IAESTE.",
      ],
    },
  },
  {
    category: "companies",
    question: {
      es: "¿Y si ya conocemos a un estudiante extranjero?",
      en: "What if we already know a foreign student?",
      ca: "I si ja coneixem un estudiant estranger?",
    },
    answer: {
      es: [
        "Podéis tramitar una oferta reservada a su nombre. Funciona fuera del calendario del intercambio, con un mes de antelación como mínimo y una cuota propia. El estudiante tiene que ser de un país con comité de IAESTE.",
      ],
      en: [
        "You can process a reserved offer in their name. It works outside the exchange calendar, with at least a month's notice and its own fee. The student must be from a country with an IAESTE committee.",
      ],
      ca: [
        "Podeu tramitar una oferta reservada a nom seu. Funciona fora del calendari de l'intercanvi, amb un mes d'antelació com a mínim i una quota pròpia. L'estudiant ha de ser d'un país amb comitè d'IAESTE.",
      ],
    },
  },
  // Universities
  {
    category: "universities",
    question: {
      es: "¿Cómo se hace una escuela o facultad centro miembro?",
      en: "How does a school or faculty become a member centre?",
      ca: "Com pot una escola o facultat fer-se centre membre?",
    },
    answer: {
      es: [
        "Con una carta a la Secretaría General de IAESTE España avalada por la secretaría académica del centro, con las especialidades que imparte, el profesor responsable y el delegado de centro. La Comisión Permanente aprueba el alta y se comunica en la siguiente Asamblea General.",
      ],
      en: [
        "With a letter to the IAESTE Spain General Secretariat backed by the centre's academic office, naming the degrees it teaches, the responsible lecturer and the centre delegate. The Standing Committee approves the membership and it is announced at the next General Assembly.",
      ],
      ca: [
        "Amb una carta a la Secretaria General d'IAESTE Espanya avalada per la secretaria acadèmica del centre, amb les especialitats que imparteix, el professor responsable i el delegat de centre. La Comissió Permanent aprova l'alta i es comunica a l'Assemblea General següent.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Qué cuesta ser centro miembro?",
      en: "What does membership cost?",
      ca: "Quant costa ser centre membre?",
    },
    answer: {
      es: [
        "Una cuota anual de centro, independiente del número de prácticas que consiga. Hay que pagarla antes de la fecha límite de entrega de ofertas para que las prácticas del centro cuenten en esa campaña.",
      ],
      en: [
        "An annual centre fee, regardless of how many internships the centre secures. It has to be paid before the offer deadline for the centre's internships to count in that campaign.",
      ],
      ca: [
        "Una quota anual de centre, independent del nombre de pràctiques que aconsegueixi. Cal pagar-la abans de la data límit de lliurament d'ofertes perquè les pràctiques del centre comptin en aquella campanya.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Quién tiene que participar?",
      en: "Who needs to be involved?",
      ca: "Qui hi ha de participar?",
    },
    answer: {
      es: [
        "Un profesor responsable, que representa al centro ante la universidad, y un delegado de centro, el estudiante que coordina el comité. El centro tiene un voto en la Asamblea General, que se reúne cada noviembre.",
      ],
      en: [
        "A responsible lecturer, who represents the centre within the university, and a centre delegate, the student who coordinates the committee. The centre has one vote at the General Assembly, which meets every November.",
      ],
      ca: [
        "Un professor responsable, que representa el centre davant la universitat, i un delegat de centre, l'estudiant que coordina el comitè. El centre té un vot a l'Assemblea General, que es reuneix cada novembre.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Mi centro tiene que acoger estudiantes de intercambio?",
      en: "Does my centre have to host exchange students?",
      ca: "El meu centre ha d'acollir estudiants d'intercanvi?",
    },
    answer: {
      es: [
        "No. Las prácticas para quienes vienen a España las ofrecen empresas y otras entidades. Un departamento también puede ofrecer una práctica si quiere.",
      ],
      en: [
        "No. Internships for those coming to Spain are offered by companies and other organisations. A department can also offer an internship if it wishes.",
      ],
      ca: [
        "No. Les pràctiques per als estudiants que arriben a Espanya les ofereixen empreses i altres entitats. Un departament també pot oferir unes pràctiques si vol.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Cómo se adjudican las prácticas?",
      en: "How are internships allocated?",
      ca: "Com s'adjudiquen les pràctiques?",
    },
    answer: {
      es: [
        "En la subasta nacional de febrero, por especialidades, según las ofertas que cada centro aporta. Dentro del centro, cualquier estudiante que cumpla los requisitos puede optar a una, en el orden que fija el comité según el trabajo hecho.",
      ],
      en: [
        "At the national auction in February, by field, according to the offers each centre brings. Within the centre, any student who meets the requirements can apply for one, in the order the committee sets based on the work done.",
      ],
      ca: [
        "A la subhasta nacional de febrer, per especialitats, segons les ofertes que aporta cada centre. Dins del centre, qualsevol estudiant que compleixi els requisits pot optar a unes pràctiques, en l'ordre que fixa el comitè segons la feina feta.",
      ],
    },
  },
  {
    category: "universities",
    question: {
      es: "¿Se reconoce como créditos?",
      en: "Is it recognised as credits?",
      ca: "Es reconeix com a crèdits?",
    },
    answer: {
      es: [
        "La Universitat Politècnica de València y la Universidad Miguel Hernández reconocen el trabajo en IAESTE como créditos optativos, y varias escuelas convalidan la práctica en sí. Depende de cada centro.",
      ],
      en: [
        "The Universitat Politècnica de València and the Universidad Miguel Hernández recognise IAESTE work as elective credits, and several schools recognise the internship itself. It depends on each centre.",
      ],
      ca: [
        "La Universitat Politècnica de València i la Universidad Miguel Hernández reconeixen la feina a IAESTE com a crèdits optatius, i diverses escoles convaliden les pràctiques en si. Depèn de cada centre.",
      ],
    },
  },
  // General
  {
    category: "general",
    question: {
      es: "¿Qué es IAESTE?",
      en: "What is IAESTE?",
      ca: "Què és IAESTE?",
    },
    answer: {
      es: [
        "Una asociación internacional sin ánimo de lucro fundada en 1948 que organiza prácticas remuneradas en más de 100 países. Tiene sede en Luxemburgo y estatus consultivo ante Naciones Unidas y la UNESCO. En España la forman escuelas y facultades organizadas en comités de estudiantes desde 1951.",
      ],
      en: [
        "An international non-profit association founded in 1948 that arranges paid internships in more than 100 countries. It is based in Luxembourg and has consultative status at the United Nations and UNESCO. In Spain it is made up of schools and faculties organised in student committees since 1951.",
      ],
      ca: [
        "Una associació internacional sense ànim de lucre fundada el 1948 que organitza pràctiques remunerades en més de 100 països. Té la seu a Luxemburg i estatus consultiu davant les Nacions Unides i la UNESCO. A Espanya la formen escoles i facultats organitzades en comitès d'estudiants des del 1951.",
      ],
    },
  },
  {
    category: "general",
    question: {
      es: "¿A quién acudo si tengo un problema durante la práctica?",
      en: "Who do I turn to if I have a problem during the internship?",
      ca: "A qui m'adreço si tinc un problema durant les pràctiques?",
    },
    answer: {
      es: [
        "Primero al comité de IAESTE del país de destino y a tu comité en España. Si no lo resuelven, IAESTE tiene una figura de defensoría a la que puedes escribir en iaeste.org/complaints.",
      ],
      en: [
        "First to the IAESTE committee in the host country and to your committee in Spain. If they cannot resolve it, IAESTE has an ombudsperson you can write to at iaeste.org/complaints.",
      ],
      ca: [
        "Primer al comitè d'IAESTE del país de destinació i al teu comitè a Espanya. Si no ho resolen, IAESTE té una defensoria a la qual pots escriure a iaeste.org/complaints.",
      ],
    },
  },
  {
    category: "general",
    question: {
      es: "¿Qué pasa después de la práctica?",
      en: "What happens after the internship?",
      ca: "Què passa després de les pràctiques?",
    },
    answer: {
      es: [
        "Rellenas un informe y recibes un certificado de tu comité. Pasas a formar parte de la red de antiguos alumnos de IAESTE, con más de 300 000 personas, y puedes contar tu experiencia en esta web.",
      ],
      en: [
        "You fill in a report and receive a certificate from your committee. You join the IAESTE alumni network, with more than 300,000 people, and you can tell your story on this site.",
      ],
      ca: [
        "Omples un informe i reps un certificat del teu comitè. Passes a formar part de la xarxa d'antics alumnes d'IAESTE, amb més de 300 000 persones, i pots explicar la teva experiència en aquest web.",
      ],
    },
  },
];
