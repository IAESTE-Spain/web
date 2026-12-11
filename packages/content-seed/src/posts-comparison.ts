import type { PostSeed } from "./post-seed";
import { STUDENT_FORM, tags } from "./post-seed";

/** IAESTE next to the other ways of doing an internship abroad. */
export const comparisonPosts: PostSeed[] = [
  {
    slug: {
      es: "iaeste-o-erasmus-practicas",
      en: "iaeste-or-erasmus-traineeship",
      ca: "iaeste-o-erasmus-practiques",
    },
    title: {
      es: "IAESTE o Erasmus prácticas",
      en: "IAESTE or an Erasmus traineeship",
      ca: "IAESTE o Erasmus pràctiques",
    },
    excerpt: {
      es: "Las dos opciones te llevan a hacer prácticas fuera, pero se consiguen de formas muy distintas. Te contamos en qué se diferencian y cuándo te conviene más cada una.",
      en: "Both options take you abroad for an internship, but you get there in very different ways. Here is how they differ and when each one suits you best.",
      ca: "Totes dues opcions et porten a fer pràctiques a fora, però s'aconsegueixen de maneres molt diferents. T'expliquem en què es diferencien i quan et convé més cadascuna.",
    },
    seo: {
      es: {
        title: "Diferencias entre IAESTE y Erasmus prácticas",
        description:
          "Adónde puedes ir, cuánto duran, quién paga y cómo se consigue plaza con IAESTE y con Erasmus prácticas, y cuándo te conviene más cada una.",
      },
      en: {
        title: "IAESTE and Erasmus traineeships compared",
        description:
          "Where you can go, how long they last, who pays and how you get a place with IAESTE and with an Erasmus traineeship, and when each suits you best.",
      },
      ca: {
        title: "Diferències entre IAESTE i Erasmus pràctiques",
        description:
          "On pots anar, quant duren, qui paga i com s'aconsegueix plaça amb IAESTE i amb Erasmus pràctiques, i quan et convé més cadascuna.",
      },
    },
    tags: [tags.students, tags.programme],
    cover: "librarySteps",
    publishedAt: "2026-12-11T09:00:00.000Z",
    body: {
      es: [
        "Si preguntas cómo hacer prácticas en otro país mientras estudias, lo más seguro es que te hablen de Erasmus prácticas, y a veces también de IAESTE. Nosotros somos IAESTE, así que no somos neutrales, pero hay casos en los que Erasmus te conviene más y también te los contamos.",
        { h2: "Qué es cada una" },
        "Erasmus prácticas es una beca de la Unión Europea que tramitas con tu universidad. Buscas una empresa en otro país, firmas un acuerdo con ella y con tu universidad, y mientras estás fuera recibes una ayuda para los gastos. Sirve para cualquier carrera.",
        "IAESTE es una asociación de estudiantes que intercambia prácticas con otros países. En vez de buscar empresa fuera, participas en el comité de tu universidad y entre todos conseguís prácticas en empresas de la zona para estudiantes extranjeros, y cada una se cambia por una plaza en otro país. La mayoría son para carreras técnicas y científicas.",
        { h2: "Dónde puedes ir" },
        "Con Erasmus te vas sobre todo a países de la Unión Europea y a otros que participan en el programa, como Noruega o Turquía. Las normas europeas dejan ir más lejos, pero cada universidad decide qué destinos admite. Como la empresa la buscas tú, puedes apuntar a una ciudad concreta.",
        "IAESTE tiene prácticas en más de 100 países de todo el mundo, aunque el destino no depende solo de ti. Cada año llegan unas plazas distintas y eliges entre las que le han tocado a tu comité.",
        { h2: "Cuánto duran" },
        "Las prácticas Erasmus duran entre 2 y 12 meses. En la mayoría de las carreras no puedes pasar de 12 meses en el grado y otros 12 en el máster, y ahí cuenta también el tiempo que hayas estado de Erasmus estudiando.",
        "Las de IAESTE pueden durar de 4 a 52 semanas. Lo habitual son entre 8 y 12 en verano, así que no pierdes clases.",
        { h2: "Quién paga" },
        "En Erasmus la ayuda viene de la Unión Europea, y cuánto te dan depende del país, de tu situación y de tu universidad, que a veces solo cubre los primeros meses. Si además la empresa te paga algo, eso lo hablas tú con ella.",
        [
          "En IAESTE te paga la empresa, y con eso tienes que poder cubrir al menos el alojamiento, la comida y el transporte. El viaje, el seguro y el visado van por tu cuenta, igual que la cuota de 220 €. Lo tienes todo en ",
          {
            text: "cuánto cuesta irse con IAESTE",
            href: "/blog/cuanto-cuesta-irse-con-iaeste",
          },
          ".",
        ],
        { h2: "Cómo se consigue la plaza" },
        "En Erasmus lo difícil es encontrar la empresa. Cuando una te dice que sí, haces los papeles con la oficina internacional de tu universidad, dentro de los plazos de su convocatoria. Si vas a terminar la carrera puedes irte en los 12 meses siguientes, pero muchas universidades piden que lo solicites antes de acabar.",
        "En IAESTE la plaza se gana durante el curso. Lo normal es empezar en septiembre u octubre, hablar con empresas, recibir a estudiantes que vienen de fuera y echar una mano con las actividades, y en febrero cada comité reparte sus plazas según lo que haya hecho cada uno. Son meses de trabajo, pero conoces a mucha gente, y cuando te aceptan el comité del otro país te busca alojamiento y suele ir a recogerte.",
        { h2: "Cuándo te conviene Erasmus" },
        {
          ul: [
            "Ya tienes una empresa que te quiere, o sabes a qué ciudad quieres ir.",
            "No tienes tiempo para participar en un comité durante el curso.",
            "Quieres irte unos meses concretos, por ejemplo el segundo cuatrimestre.",
            "Tu carrera no es técnica ni científica, porque en IAESTE salen pocas plazas de otras ramas.",
          ],
        },
        { h2: "Cuándo te conviene IAESTE" },
        {
          ul: [
            "No sabes por dónde empezar a buscar empresa en otro país.",
            "Te gustaría irte fuera de Europa.",
            "Necesitas que lo que te pagan te dé para vivir allí.",
            "Te apetece meterte en una asociación y conocer a estudiantes de otros países antes de irte.",
          ],
        },
        { h2: "¿Se pueden hacer las dos?" },
        "Sí. Son programas distintos y uno no te impide hacer el otro, así que puedes irte un verano con IAESTE y otro año con Erasmus.",
        [
          "Si quieres probar con IAESTE, ",
          { text: "déjanos tus datos", href: STUDENT_FORM },
          " y te ponemos en contacto con el comité de tu universidad. Si todavía no hay, te ayudamos a encontrar uno cerca o a crear uno nuevo.",
        ],
      ],
      en: [
        "If you ask how to do an internship in another country while you study, people will most likely tell you about Erasmus traineeships, and sometimes about IAESTE too. We are IAESTE, so we are not neutral, but there are cases where Erasmus suits you better and we will tell you about those as well.",
        { h2: "What each one is" },
        "An Erasmus traineeship is a European Union grant that you apply for through your university. You look for a company in another country, sign an agreement with it and your university, and while you are away you get some money towards your costs. It is open to any degree.",
        "IAESTE is a student association that exchanges internships with other countries. Instead of looking for a company abroad, you take part in the committee at your university and together you find internships at local companies for foreign students, and each one is swapped for a place in another country. Most of them are for technical and scientific degrees.",
        { h2: "Where you can go" },
        "With Erasmus you mostly go to countries in the European Union and others that take part in the programme, such as Norway or Turkey. European rules let you go further, but each university decides which destinations it accepts. As you look for the company yourself, you can aim for a particular city.",
        "IAESTE has internships in more than 100 countries around the world, although the destination is not only up to you. Different places come in each year and you choose from the ones your committee has been given.",
        { h2: "How long they last" },
        "Erasmus traineeships last between 2 and 12 months. On most degrees you cannot go over 12 months during your bachelor's and another 12 during your master's, and any time you have spent studying on an Erasmus counts towards that.",
        "IAESTE ones can last from 4 to 52 weeks. Most are between 8 and 12 in summer, so you do not miss classes.",
        { h2: "Who pays" },
        "With Erasmus the money comes from the European Union, and how much you get depends on the country, your situation and your university, which sometimes only covers the first months. If the company pays you something as well, that is between you and them.",
        [
          "With IAESTE the company pays you, and that has to be enough for at least housing, food and transport. Travel, insurance and the visa are up to you, and so is the 220 € fee. It is all in ",
          {
            text: "what an IAESTE internship costs",
            href: "/en/blog/what-an-iaeste-internship-costs",
          },
          ".",
        ],
        { h2: "How you get a place" },
        "With Erasmus the hard part is finding the company. Once one says yes, you do the paperwork with your university's international office, within the deadlines of its call. If you are about to finish your degree you can go in the following 12 months, but many universities ask you to apply before you finish.",
        "With IAESTE you earn your place during the year. People usually start in September or October, talk to companies, welcome students who come from abroad and help out with the activities, and in February each committee shares out its places according to what everyone has done. It is months of work, but you meet a lot of people, and once you are accepted the committee in the other country finds you housing and usually comes to meet you.",
        { h2: "When Erasmus suits you better" },
        {
          ul: [
            "You already have a company that wants you, or you know which city you want to go to.",
            "You do not have time to take part in a committee during the year.",
            "You want to go for particular months, for example the second semester.",
            "Your degree is not technical or scientific, because IAESTE gets few places in other fields.",
          ],
        },
        { h2: "When IAESTE suits you better" },
        {
          ul: [
            "You do not know where to start looking for a company in another country.",
            "You would like to go outside Europe.",
            "You need what you are paid to be enough to live on there.",
            "You like the idea of joining an association and meeting students from other countries before you go.",
          ],
        },
        { h2: "Can you do both?" },
        "Yes. They are separate programmes and doing one does not rule out the other, so you can go one summer with IAESTE and another year with Erasmus.",
        [
          "If you want to try IAESTE, ",
          { text: "leave your details", href: STUDENT_FORM },
          " and we will put you in touch with the committee at your university. If there is none yet, we will help you find one nearby or start a new one.",
        ],
      ],
      ca: [
        "Si preguntes com fer pràctiques en un altre país mentre estudies, el més segur és que et parlin d'Erasmus pràctiques, i de vegades també d'IAESTE. Nosaltres som IAESTE, així que no som neutrals, però hi ha casos en què Erasmus et convé més i també te'ls expliquem.",
        { h2: "Què és cadascuna" },
        "Erasmus pràctiques és una beca de la Unió Europea que tramites amb la teva universitat. Busques una empresa en un altre país, signes un acord amb ella i amb la teva universitat, i mentre ets a fora reps un ajut per a les despeses. Serveix per a qualsevol carrera.",
        "IAESTE és una associació d'estudiants que intercanvia pràctiques amb altres països. En lloc de buscar empresa a fora, participes al comitè de la teva universitat i entre tots aconseguiu pràctiques en empreses de la zona per a estudiants estrangers, i cadascuna es canvia per una plaça en un altre país. La majoria són per a carreres tècniques i científiques.",
        { h2: "On pots anar" },
        "Amb Erasmus marxes sobretot a països de la Unió Europea i a altres que participen en el programa, com Noruega o Turquia. Les normes europees deixen anar més lluny, però cada universitat decideix quines destinacions admet. Com que l'empresa la busques tu, pots apuntar a una ciutat concreta.",
        "IAESTE té pràctiques en més de 100 països de tot el món, tot i que la destinació no depèn només de tu. Cada any arriben unes places diferents i tries entre les que han tocat al teu comitè.",
        { h2: "Quant duren" },
        "Les pràctiques Erasmus duren entre 2 i 12 mesos. En la majoria de les carreres no pots passar de 12 mesos al grau i 12 més al màster, i aquí també compta el temps que hagis estat d'Erasmus estudiant.",
        "Les d'IAESTE poden durar de 4 a 52 setmanes. El més habitual són entre 8 i 12 a l'estiu, així que no perds classes.",
        { h2: "Qui paga" },
        "A Erasmus l'ajut ve de la Unió Europea, i quant et donen depèn del país, de la teva situació i de la teva universitat, que de vegades només cobreix els primers mesos. Si a més l'empresa et paga alguna cosa, això ho parles tu amb ella.",
        [
          "A IAESTE et paga l'empresa, i amb això has de poder cobrir com a mínim l'allotjament, el menjar i el transport. El viatge, l'assegurança i el visat van a càrrec teu, igual que la quota de 220 €. Ho tens tot a ",
          {
            text: "quant costa marxar amb IAESTE",
            href: "/ca/blog/quant-costa-marxar-amb-iaeste",
          },
          ".",
        ],
        { h2: "Com s'aconsegueix la plaça" },
        "A Erasmus el més difícil és trobar l'empresa. Quan una et diu que sí, fas els papers amb l'oficina internacional de la teva universitat, dins dels terminis de la seva convocatòria. Si ets a punt d'acabar la carrera pots marxar durant els 12 mesos següents, però moltes universitats demanen que ho sol·licitis abans d'acabar.",
        "A IAESTE la plaça es guanya durant el curs. El més normal és començar al setembre o a l'octubre, parlar amb empreses, rebre estudiants que venen de fora i donar un cop de mà amb les activitats, i al febrer cada comitè reparteix les seves places segons el que hagi fet cadascú. Són mesos de feina, però coneixes molta gent, i quan t'accepten el comitè de l'altre país et busca allotjament i normalment et ve a buscar.",
        { h2: "Quan et convé Erasmus" },
        {
          ul: [
            "Ja tens una empresa que et vol, o saps a quina ciutat vols anar.",
            "No tens temps per participar en un comitè durant el curs.",
            "Vols marxar uns mesos concrets, per exemple el segon quadrimestre.",
            "La teva carrera no és tècnica ni científica, perquè a IAESTE surten poques places d'altres branques.",
          ],
        },
        { h2: "Quan et convé IAESTE" },
        {
          ul: [
            "No saps per on començar a buscar empresa en un altre país.",
            "T'agradaria marxar fora d'Europa.",
            "Necessites que el que et paguen t'arribi per viure allà.",
            "Et ve de gust entrar en una associació i conèixer estudiants d'altres països abans de marxar.",
          ],
        },
        { h2: "Es poden fer totes dues?" },
        "Sí. Són programes diferents i fer-ne un no t'impedeix fer l'altre, així que pots marxar un estiu amb IAESTE i un altre any amb Erasmus.",
        [
          "Si vols provar amb IAESTE, ",
          { text: "deixa'ns les teves dades", href: STUDENT_FORM },
          " i et posem en contacte amb el comitè de la teva universitat. Si encara no n'hi ha, t'ajudem a trobar-ne un a prop o a crear-ne un de nou.",
        ],
      ],
    },
  },
];
