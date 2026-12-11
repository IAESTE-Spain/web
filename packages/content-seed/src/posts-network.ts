import type { PostSeed } from "./post-seed";
import { STUDENT_FORM, tags } from "./post-seed";

/** Committees, hosting companies, the trip itself and the history. */
export const networkPosts: PostSeed[] = [
  {
    slug: {
      es: "que-es-un-comite-local",
      en: "what-a-local-committee-is",
      ca: "que-es-un-comite-local",
    },
    title: {
      es: "Qué es un comité local y cómo se crea uno",
      en: "What a local committee is and how to start one",
      ca: "Què és un comitè local i com se'n crea un",
    },
    excerpt: {
      es: "Un comité local es el grupo de estudiantes de una escuela o facultad miembro. Qué hace, quién lo forma y qué hace falta para crear uno donde no hay.",
      en: "A local committee is the group of students at a member school or faculty. What it does, who is in it and what it takes to start one where there is none.",
      ca: "Un comitè local és el grup d'estudiants d'una escola o facultat membre. Què fa, qui el forma i què cal per crear-ne un on no n'hi ha.",
    },
    seo: {
      es: {
        title: "Cómo crear un comité de IAESTE en tu universidad",
        description:
          "Si quieres crear un comité en tu universidad, escríbenos y te ayudamos. Aquí tienes qué hace un comité local durante el curso y quién lo forma.",
      },
      en: {
        title: "How to start an IAESTE committee at your university",
        description:
          "If you want to start a committee at your university, write to us and we will help. Here is what a local committee does in a year and who is in it.",
      },
      ca: {
        title: "Com crear un comitè d'IAESTE a la teva universitat",
        description:
          "Si vols crear un comitè a la teva universitat, escriu-nos i t'ajudem. Aquí tens què fa un comitè local durant el curs i qui el forma.",
      },
    },
    tags: [tags.committees],
    cover: "coverCommittee",
    publishedAt: "2026-09-10T09:00:00.000Z",
    body: {
      es: [
        "IAESTE España está formada por centros, no por personas. Un centro es una escuela o facultad, o la asociación de estudiantes que la representa, admitida como miembro. El comité local es el grupo de estudiantes que hace el trabajo en ese centro.",
        { h2: "Quién forma un centro" },
        "Cada centro necesita como mínimo dos figuras. El profesor responsable representa al centro ante la universidad y vela por la continuidad. El delegado de centro es el estudiante que coordina el comité, lo representa en las reuniones nacionales y firma con el profesor cualquier solicitud. El resto del comité se organiza como quiera dentro de los estatutos.",
        "Cada centro tiene un voto en la Asamblea General, que se reúne cada noviembre, y paga una cuota anual independiente de cuántas prácticas consiga.",
        { h2: "Delegaciones y centros no adscritos" },
        "Los centros de una misma zona se agrupan en delegaciones regionales, que llevan la gestión administrativa, tratan con la Secretaría General y median cuando dos centros se disputan una empresa. Hay delegaciones en Andalucía, Cataluña, Euskadi, Madrid y la Comunitat Valenciana. Los centros de otras comunidades son centros no adscritos y tratan directamente con la Secretaría General, con Zaragoza como referencia.",
        { h2: "Qué hace el comité durante el curso" },
        {
          ul: [
            "Visita empresas de su ciudad entre octubre y diciembre y consigue ofertas de prácticas para estudiantes extranjeros.",
            "Recibe a los estudiantes que llegan a hacer prácticas en su ciudad, les busca alojamiento, les acompaña el primer día y organiza su programa social.",
            "Hace el seguimiento de cada práctica que consiguió y media si hay problemas entre la empresa y el estudiante.",
            "Ordena a sus miembros para elegir plaza, nomina a sus estudiantes y revisa su documentación.",
            "Organiza sesiones informativas, lleva las redes y las cuentas y forma a los voluntarios nuevos.",
          ],
        },
        "Además, cada año hay reuniones nacionales, como la Asamblea de noviembre y la subasta de febrero, y encuentros internacionales de comités, donde voluntarios de distintos países trabajan juntos.",
        { h2: "Cómo crear uno" },
        [
          { text: "Escríbenos", href: STUDENT_FORM },
          " y te ayudamos. No hace falta que tengas nada preparado ni que seáis muchos, porque podemos mirar juntos por dónde empezar y acompañaros con las primeras empresas. Si hay un comité cerca, también puedes empezar por ahí y crear el tuyo más adelante.",
        ],
        "Para que el comité sea oficial, tu escuela o facultad tiene que hacerse centro miembro. Eso pide un profesor responsable, una carta de la escuela a la Secretaría General y una cuota anual que paga el centro, y con todo ello también te echamos una mano.",
      ],
      en: [
        "IAESTE Spain is made up of centres, not people. A centre is a school or faculty, or the student association that represents it, admitted as a member. The local committee is the group of students who do the work at that centre.",
        { h2: "Who makes up a centre" },
        "Each centre needs at least two figures. The responsible lecturer represents the centre within the university and looks after continuity. The centre delegate is the student who coordinates the committee, represents it at national meetings and signs any application together with the lecturer. The rest of the committee organises itself as it likes within the statutes.",
        "Each centre has one vote at the General Assembly, which meets every November, and pays an annual fee regardless of how many internships it secures.",
        { h2: "Delegations and unattached centres" },
        "Centres in the same area group into regional delegations, which handle the administration, deal with the General Secretariat and mediate when two centres compete for a company. There are delegations in Andalusia, Catalonia, the Basque Country, Madrid and the Valencian Community. Centres in other regions are unattached and deal directly with the General Secretariat, with Zaragoza as their reference.",
        { h2: "What the committee does during the year" },
        {
          ul: [
            "Visits companies in its city between October and December and secures internship offers for foreign students.",
            "Welcomes the students who arrive to intern in its city, finds them housing, goes with them on their first day and runs their social programme.",
            "Follows up every internship it secured and mediates if problems arise between the company and the student.",
            "Ranks its members to choose places, nominates its students and checks their documents.",
            "Runs information sessions, looks after social media and the accounts, and trains new volunteers.",
          ],
        },
        "On top of that, every year there are national meetings, such as the November Assembly and the February auction, and international committee gatherings where volunteers from different countries work together.",
        { h2: "How to start one" },
        [
          { text: "Write to us", href: STUDENT_FORM },
          " and we will help you. You do not need to have anything ready or be a big group, because we can work out together where to start and be with you for the first companies. If there is a committee nearby, you can also begin there and start your own later on.",
        ],
        "For the committee to be official, your school or faculty has to become a member centre. That takes a responsible lecturer, a letter from the school to the General Secretariat and an annual fee paid by the centre, and we will give you a hand with all of it.",
      ],
      ca: [
        "IAESTE Espanya està formada per centres, no per persones. Un centre és una escola o facultat, o l'associació d'estudiants que la representa, admesa com a membre. El comitè local és el grup d'estudiants que fa la feina en aquest centre.",
        { h2: "Qui forma un centre" },
        "Cada centre necessita com a mínim dues figures. El professor responsable representa el centre davant la universitat i vetlla per la continuïtat. El delegat de centre és l'estudiant que coordina el comitè, el representa a les reunions nacionals i signa amb el professor qualsevol sol·licitud. La resta del comitè s'organitza com vol dins dels estatuts.",
        "Cada centre té un vot a l'Assemblea General, que es reuneix cada novembre, i paga una quota anual independentment de quantes pràctiques aconsegueixi.",
        { h2: "Delegacions i centres no adscrits" },
        "Els centres d'una mateixa zona s'agrupen en delegacions regionals, que porten la gestió administrativa, tracten amb la Secretaria General i fan de mediadores quan dos centres es disputen una empresa. Hi ha delegacions a Andalusia, Catalunya, Euskadi, Madrid i la Comunitat Valenciana. Els centres d'altres comunitats són centres no adscrits i tracten directament amb la Secretaria General, amb Saragossa com a referència.",
        { h2: "Què fa el comitè durant el curs" },
        {
          ul: [
            "Visita empreses de la seva ciutat entre octubre i desembre i aconsegueix ofertes de pràctiques per a estudiants estrangers.",
            "Rep els estudiants que arriben a fer pràctiques a la seva ciutat, els busca allotjament, els acompanya el primer dia i n'organitza el programa social.",
            "Fa el seguiment de cada pràctica que ha aconseguit i fa de mediador si hi ha problemes entre l'empresa i l'estudiant.",
            "Ordena els seus membres per triar plaça, nomina els seus estudiants i en revisa la documentació.",
            "Organitza sessions informatives, porta les xarxes i els comptes i forma els voluntaris nous.",
          ],
        },
        "A més, cada any hi ha reunions nacionals, com l'Assemblea de novembre i la subhasta de febrer, i trobades internacionals de comitès, on voluntaris de diferents països treballen junts.",
        { h2: "Com crear-ne un" },
        [
          { text: "Escriu-nos", href: STUDENT_FORM },
          " i t'ajudem. No cal que tinguis res preparat ni que sigueu molts, perquè podem mirar junts per on començar i acompanyar-vos amb les primeres empreses. Si hi ha un comitè a prop, també pots començar per allà i crear el teu més endavant.",
        ],
        "Perquè el comitè sigui oficial, la teva escola o facultat s'ha de fer centre membre. Això demana un professor responsable, una carta de l'escola a la Secretaria General i una quota anual que paga el centre, i amb tot plegat també et donem un cop de mà.",
      ],
    },
  },
  {
    slug: {
      es: "acoger-a-un-estudiante-en-tu-empresa",
      en: "hosting-an-iaeste-intern",
      ca: "acollir-un-estudiant-a-la-teva-empresa",
    },
    title: {
      es: "Acoger a un estudiante IAESTE en tu empresa, paso a paso",
      en: "Hosting an IAESTE intern at your company, step by step",
      ca: "Acollir un estudiant d'IAESTE a la teva empresa, pas a pas",
    },
    excerpt: {
      es: "Del formulario de oferta al informe final. Qué rellenas, qué pagas, qué hace IAESTE y qué esperar del estudiante.",
      en: "From the offer form to the final report. What you fill in, what you pay, what IAESTE does and what to expect from the student.",
      ca: "Del formulari d'oferta a l'informe final. Què emplenes, què pagues, què fa IAESTE i què pots esperar de l'estudiant.",
    },
    seo: {
      es: {
        title: "Cómo acoger a un estudiante en prácticas",
        description:
          "Qué rellena la empresa, cuánto paga, cómo se elige al candidato y de qué se ocupa IAESTE. El proceso, desde la oferta hasta el informe final.",
      },
      en: {
        title: "How to host an international intern",
        description:
          "What the company fills in, what it pays, how the candidate is chosen and what IAESTE does. The process, from the offer to the final report.",
      },
      ca: {
        title: "Com acollir un estudiant en pràctiques",
        description:
          "Què emplena l'empresa, quant paga, com es tria el candidat i de què s'encarrega IAESTE. El procés, des de l'oferta fins a l'informe final.",
      },
    },
    tags: [tags.companies],
    cover: "coverHosting",
    publishedAt: "2026-09-12T09:00:00.000Z",
    body: {
      es: [
        "Más de 3000 organizaciones acogen estudiantes IAESTE cada año. Para una empresa española, el proceso tiene cinco pasos y ningún coste de gestión.",
        { h2: "1. Contacta con un comité" },
        [
          "Escribe a ",
          { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
          " o al comité local más cercano. Las ofertas que se entregan antes de mediados de diciembre entran en el intercambio de enero, que es de donde salen la mayoría de los candidatos. Una oferta en cualquier otra fecha también se tramita.",
        ],
        { h2: "2. Rellena la oferta" },
        "El formulario de oferta describe la práctica. Especialidad y nivel de estudios, idiomas y nivel exigido, duración en semanas o como intervalo, periodo de inicio, remuneración, tareas y requisitos concretos como programas, lenguajes o técnicas. Puedes incluir varias especialidades en una misma oferta.",
        "Algunas condiciones hacen la oferta más difícil de intercambiar. Pedir español obligatorio la orienta hacia Latinoamérica, y una duración larga la orienta hacia la Unión Europea, porque los estudiantes de fuera del Espacio Económico Europeo suelen quedarse hasta 12 semanas. Cuanto más abierta, más fácil encontrar candidato.",
        { h2: "3. Elige al candidato" },
        "Entre marzo y abril recibes la candidatura del estudiante que el país de origen ha seleccionado. Incluye currículum, expediente, carta de motivación y certificados. Puedes entrevistarle. Si no encaja, pedimos una segunda candidatura al mismo país. La decisión final es tuya.",
        { h2: "4. Recibe al estudiante" },
        "El comité local recoge al estudiante a su llegada, le busca alojamiento, le ayuda con el visado si hace falta y le acompaña el primer día. Tú le asignas un supervisor, un puesto de trabajo con lo necesario y tareas acordes con su formación. La jornada es de unas 8 horas.",
        "Los compromisos de la empresa son tres. Aceptar a un estudiante que cumpla la oferta, asignarle tareas y supervisión acordes con su formación, y pagarle lo indicado. El pago mínimo en España es de 800 € netos al mes, la empresa asume la Seguridad Social y el IRPF, y el primer pago se hace como máximo seis semanas después de empezar.",
        { h2: "5. Cierra la práctica" },
        "Al terminar, la empresa rellena un breve informe y el estudiante otro. Si la práctica ha ido bien, la empresa puede ofrecer un contrato o una segunda práctica. Una oferta reservada permite repetir con el mismo estudiante fuera del calendario, con un mes de antelación.",
        [
          "Cada práctica que tu empresa ofrece en España se convierte en una plaza en el extranjero para un estudiante de tu ciudad. Si quieres ofrecer una, en la ",
          { text: "página para empresas", href: "/companies" },
          " tienes las condiciones y las preguntas que más nos hacen.",
        ],
      ],
      en: [
        "More than 3,000 organisations host IAESTE interns every year. For a Spanish company, the process has five steps and no management fee.",
        { h2: "1. Contact a committee" },
        [
          "Email ",
          { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
          " or the nearest local committee. Offers handed in before mid-December go into the January exchange, which is where most candidates come from. An offer at any other time is processed too.",
        ],
        { h2: "2. Fill in the offer" },
        "The offer form describes the internship. Field and level of study, languages and the level required, duration in weeks or as a range, start period, pay, tasks and specific requirements such as software, programming languages or techniques. You can include several fields in one offer.",
        "Some conditions make an offer harder to exchange. Requiring Spanish steers it towards Latin America, and a long duration steers it towards the European Union, because students from outside the European Economic Area usually stay up to 12 weeks. The more open the offer, the easier it is to find a candidate.",
        { h2: "3. Choose the candidate" },
        "Between March and April you receive the application of the student the home country has selected. It includes a CV, transcript, motivation letter and certificates. You can interview them. If they do not fit, we ask the same country for a second application. The final decision is yours.",
        { h2: "4. Welcome the student" },
        "The local committee meets the student on arrival, finds them housing, helps with the visa if needed and goes with them on their first day. You assign a supervisor, a workplace with what they need and tasks that match their training. The working day is around 8 hours.",
        "The company commits to three things. Accepting a student who meets the offer, assigning tasks and supervision that match their training, and paying what the offer states. The minimum pay in Spain is 800 € net a month, the company covers social security and income tax, and the first payment is made within six weeks of starting.",
        { h2: "5. Close the internship" },
        "At the end, the company fills in a short report and so does the student. If the internship went well, the company can offer a contract or a second internship. A reserved offer lets you repeat with the same student outside the calendar, with a month's notice.",
        [
          "Every internship your company offers in Spain becomes a place abroad for a student from your city. If you would like to offer one, the ",
          { text: "companies page", href: "/companies" },
          " has the terms and the questions we get asked most.",
        ],
      ],
      ca: [
        "Més de 3000 organitzacions acullen estudiants d'IAESTE cada any. Per a una empresa espanyola, el procés té cinc passos i cap cost de gestió.",
        { h2: "1. Contacta amb un comitè" },
        [
          "Escriu a ",
          { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
          " o al comitè local més proper. Les ofertes que s'entreguen abans de mitjan desembre entren a l'intercanvi de gener, que és d'on surten la majoria dels candidats. Una oferta en qualsevol altra data també es tramita.",
        ],
        { h2: "2. Emplena l'oferta" },
        "El formulari d'oferta descriu la pràctica. Especialitat i nivell d'estudis, idiomes i nivell exigit, durada en setmanes o com a interval, període d'inici, remuneració, tasques i requisits concrets com ara programes, llenguatges o tècniques. Pots incloure diverses especialitats en una mateixa oferta.",
        "Algunes condicions fan que l'oferta sigui més difícil d'intercanviar. Exigir castellà l'orienta cap a Llatinoamèrica, i una durada llarga l'orienta cap a la Unió Europea, perquè els estudiants de fora de l'Espai Econòmic Europeu solen quedar-se fins a 12 setmanes. Com més oberta sigui, més fàcil és trobar candidat.",
        { h2: "3. Tria el candidat" },
        "Entre març i abril reps la candidatura de l'estudiant que ha seleccionat el país d'origen. Inclou currículum, expedient, carta de motivació i certificats. Li pots fer una entrevista. Si no encaixa, demanem una segona candidatura al mateix país. La decisió final és teva.",
        { h2: "4. Rep l'estudiant" },
        "El comitè local va a buscar l'estudiant quan arriba, li troba allotjament, l'ajuda amb el visat si cal i l'acompanya el primer dia. Tu li assignes un supervisor, un lloc de treball amb tot el que necessita i tasques d'acord amb la seva formació. La jornada és d'unes 8 hores.",
        "L'empresa es compromet a tres coses. Acceptar un estudiant que compleixi els requisits de l'oferta, assignar-li tasques i supervisió d'acord amb la seva formació, i pagar-li el que s'hi indica. El pagament mínim a Espanya és de 800 € nets al mes, l'empresa assumeix la Seguretat Social i l'IRPF, i el primer pagament es fa com a màxim sis setmanes després de començar.",
        { h2: "5. Tanca la pràctica" },
        "En acabar, l'empresa emplena un informe breu i l'estudiant, un altre. Si la pràctica ha anat bé, l'empresa pot oferir un contracte o una segona pràctica. Una oferta reservada permet repetir amb el mateix estudiant fora del calendari, amb un mes d'antelació.",
        [
          "Cada pràctica que la teva empresa ofereix a Espanya es converteix en una plaça a l'estranger per a un estudiant de la teva ciutat. Si en vols oferir una, a la ",
          { text: "pàgina per a empreses", href: "/companies" },
          " tens les condicions i les preguntes que més ens fan.",
        ],
      ],
    },
  },
  {
    slug: {
      es: "desde-que-te-aceptan-hasta-que-vuelves",
      en: "from-acceptance-to-coming-home",
      ca: "des-que-et-accepten-fins-que-tornes",
    },
    title: {
      es: "Desde que te aceptan hasta que vuelves",
      en: "From acceptance to coming home",
      ca: "Des que t'accepten fins que tornes",
    },
    excerpt: {
      es: "Plazos de respuesta, visado, alojamiento, llegada, primer día, informe y certificado. Lo que pasa después de la subasta.",
      en: "Response deadlines, visa, housing, arrival, first day, report and certificate. What happens after the auction.",
      ca: "Terminis de resposta, visat, allotjament, arribada, primer dia, informe i certificat. El que passa després de la subhasta.",
    },
    seo: {
      es: {
        title: "Preparar unas prácticas en el extranjero",
        description:
          "Qué pasa desde que te aceptan hasta que vuelves. Los plazos de respuesta, el visado, el seguro, el alojamiento, los primeros días y el certificado.",
      },
      en: {
        title: "Getting ready for an internship abroad",
        description:
          "What happens from the day you are accepted until you come home. Response deadlines, visa, insurance, housing, the first days and the certificate.",
      },
      ca: {
        title: "Preparar unes pràctiques a l'estranger",
        description:
          "Què passa des que t'accepten fins que tornes. Els terminis de resposta, el visat, l'assegurança, l'allotjament, els primers dies i el certificat.",
      },
    },
    tags: [tags.students],
    cover: "coverAfterAuction",
    publishedAt: "2026-09-15T09:00:00.000Z",
    body: {
      es: [
        "Tienes plaza y has enviado la candidatura. Esto es lo que pasa a partir de ahí, con los plazos que IAESTE fija para todos los países.",
        { h2: "La respuesta" },
        "El país de destino confirma en dos semanas como máximo que ha recibido tu candidatura, y la empresa decide en cinco. Si no recibes noticias en ese tiempo, puedes retirar la candidatura o pedir otra plaza. Si te aceptan, confirmas en dos semanas que vas.",
        { h2: "Antes de salir" },
        {
          ul: [
            "Contrata el seguro de viaje, salud, accidentes y responsabilidad civil para toda la estancia y entrega el justificante a tu comité.",
            "Si necesitas visado o permiso de trabajo, el comité de destino te manda la carta de aceptación y los documentos. Comprueba también si necesitas visado de tránsito en las escalas.",
            "Revisa que el pasaporte sea válido al menos seis meses después del final de la práctica.",
            "Da a tu comité un contacto de emergencia, a ser posible alguien de tu país que hable inglés.",
            "Lleva dinero para las primeras semanas. El primer pago llega como máximo seis semanas después de empezar.",
            "Lee sobre la cultura y las leyes del país. Algunos comités envían una guía de bienvenida.",
          ],
        },
        { h2: "El alojamiento" },
        "El comité de destino lo gestiona. La oferta indica el tipo y, al aceptarte, te dan los detalles y cómo reservarlo. Puede ser residencia, piso compartido o familia.",
        { h2: "La llegada" },
        "Envía tus datos de viaje a tu comité con tiempo, que los pasa al de destino. Normalmente alguien de IAESTE te recoge, te lleva al alojamiento y te enseña la zona. Tendrás el teléfono del comité para emergencias. El primer día te dicen dónde ir, a qué hora y quién te recibe. Si dudas con la ropa, business casual.",
        { h2: "Durante la práctica" },
        "Tienes un supervisor para el trabajo y una persona de contacto para los trámites, como abrir una cuenta bancaria o registrarte. El comité organiza el programa social y te pone en contacto con los demás estudiantes IAESTE de la zona. Si hay un problema en el trabajo o con el alojamiento, avisa al comité de destino cuanto antes. Si no lo resuelven, escribe a tu comité en España y, en última instancia, a la defensoría de IAESTE.",
        "Cortar una práctica antes de tiempo solo debe hacerse por una emergencia, y avisando a la empresa y al comité de inmediato.",
        { h2: "Al volver" },
        [
          "Rellenas el informe de estudiante, la empresa rellena el suyo y tu comité te da un certificado de la práctica. Ponlo en el currículum. Y si quieres, ",
          { text: "cuéntanos cómo fue", href: "/contact" },
          " para publicarlo aquí.",
        ],
      ],
      en: [
        "You have a place and you have sent your application. This is what happens from here, with the deadlines IAESTE sets for every country.",
        { h2: "The answer" },
        "The host country confirms within two weeks at most that it has received your application, and the employer decides within five. If you hear nothing in that time, you can withdraw the application or ask for another place. If you are accepted, you confirm within two weeks that you are going.",
        { h2: "Before you leave" },
        {
          ul: [
            "Take out travel, health, accident and liability insurance for the whole stay and hand proof of it to your committee.",
            "If you need a visa or work permit, the host committee sends you the acceptance letter and the documents. Check whether you need a transit visa for any stopovers too.",
            "Make sure your passport is valid for at least six months after the internship ends.",
            "Give your committee an emergency contact, ideally someone in your country who speaks English.",
            "Bring money for the first weeks. The first payment arrives within six weeks of starting.",
            "Read about the country's culture and laws. Some committees send a welcome guide.",
          ],
        },
        { h2: "Housing" },
        "The host committee arranges it. The offer states the type and, once you are accepted, they send you the details and how to book it. It can be a hall of residence, a shared flat or a host family.",
        { h2: "Arrival" },
        "Send your travel details to your committee in good time, and they pass them to the host committee. Someone from IAESTE usually meets you, takes you to your housing and shows you around. You will have the committee's phone number for emergencies. On the first day they tell you where to go, at what time and who will meet you. If in doubt about clothes, business casual.",
        { h2: "During the internship" },
        "You have a supervisor for the work and a contact person for the paperwork, such as opening a bank account or registering. The committee runs the social programme and puts you in touch with the other IAESTE students in the area. If there is a problem at work or with the housing, tell the host committee as soon as you can. If they cannot solve it, write to your committee in Spain and, as a last resort, to the IAESTE ombudsperson.",
        "Cutting an internship short should only happen in an emergency, and you must tell the employer and the committee straight away.",
        { h2: "When you get back" },
        [
          "You fill in the student report, the employer fills in theirs and your committee gives you a certificate for the internship. Put it on your CV. And if you like, ",
          { text: "tell us how it went", href: "/contact" },
          " so we can publish it here.",
        ],
      ],
      ca: [
        "Tens plaça i has enviat la candidatura. Això és el que passa a partir d'aquí, amb els terminis que IAESTE fixa per a tots els països.",
        { h2: "La resposta" },
        "El país de destinació confirma en dues setmanes com a màxim que ha rebut la teva candidatura, i l'empresa decideix en cinc. Si en aquest temps no en saps res, pots retirar la candidatura o demanar una altra plaça. Si t'accepten, confirmes en dues setmanes que hi vas.",
        { h2: "Abans de marxar" },
        {
          ul: [
            "Contracta l'assegurança de viatge, salut, accidents i responsabilitat civil per a tota l'estada i lliura'n el justificant al teu comitè.",
            "Si necessites visat o permís de treball, el comitè de destinació t'envia la carta d'acceptació i els documents. Comprova també si necessites visat de trànsit per a les escales.",
            "Comprova que el passaport sigui vàlid fins a sis mesos després del final de la pràctica, com a mínim.",
            "Dona al teu comitè un contacte d'emergència, si pot ser algú del teu país que parli anglès.",
            "Porta diners per a les primeres setmanes. El primer pagament arriba com a màxim sis setmanes després de començar.",
            "Informa't sobre la cultura i les lleis del país. Alguns comitès envien una guia de benvinguda.",
          ],
        },
        { h2: "L'allotjament" },
        "Se n'encarrega el comitè de destinació. L'oferta n'indica el tipus i, quan t'accepten, et donen els detalls i t'expliquen com reservar-lo. Pot ser una residència, un pis compartit o una família.",
        { h2: "L'arribada" },
        "Envia amb temps les teves dades de viatge al teu comitè, que les passa al de destinació. Normalment algú d'IAESTE et va a buscar, et porta a l'allotjament i t'ensenya la zona. Tindràs el telèfon del comitè per a emergències. El primer dia et diuen on has d'anar, a quina hora i qui et rebrà. Si no saps què posar-te, business casual.",
        { h2: "Durant la pràctica" },
        "Tens un supervisor per a la feina i una persona de contacte per als tràmits, com obrir un compte bancari o registrar-te. El comitè organitza el programa social i et posa en contacte amb els altres estudiants d'IAESTE de la zona. Si tens un problema a la feina o amb l'allotjament, avisa el comitè de destinació com més aviat millor. Si no el resolen, escriu al teu comitè a Espanya i, en última instància, a la defensoria d'IAESTE.",
        "Una pràctica només s'ha d'interrompre abans d'hora per una emergència, i cal avisar l'empresa i el comitè de seguida.",
        { h2: "En tornar" },
        [
          "Emplenes l'informe d'estudiant, l'empresa emplena el seu i el teu comitè et dona un certificat de la pràctica. Posa'l al currículum. I si vols, ",
          { text: "explica'ns com va anar", href: "/contact" },
          " perquè ho publiquem aquí.",
        ],
      ],
    },
  },
  {
    slug: {
      es: "historia-de-iaeste-y-de-iaeste-espana",
      en: "history-of-iaeste-and-iaeste-spain",
      ca: "historia-de-iaeste-i-de-iaeste-espanya",
    },
    title: {
      es: "1948, 1951 y hoy. La historia de IAESTE y de IAESTE España",
      en: "1948, 1951 and today. The history of IAESTE and IAESTE Spain",
      ca: "1948, 1951 i avui. La història d'IAESTE i d'IAESTE Espanya",
    },
    excerpt: {
      es: "Diez países en el Imperial College de Londres, dos escuelas de ingenieros en España y 374 000 estudiantes después.",
      en: "Ten countries at Imperial College London, two engineering schools in Spain and 374,000 students later.",
      ca: "Deu països a l'Imperial College de Londres, dues escoles d'enginyers a Espanya i 374 000 estudiants després.",
    },
    seo: {
      es: {
        title: "Historia de la asociación desde 1948",
        description:
          "IAESTE nació en Londres en 1948 y España entró en 1951. Cómo pasó de diez países a más de 100 y cómo se fueron organizando los comités de aquí.",
      },
      en: {
        title: "History of the association since 1948",
        description:
          "IAESTE began in London in 1948 and Spain joined in 1951. How it went from ten countries to more than 100, and how the Spanish committees took shape.",
      },
      ca: {
        title: "Història de l'associació des del 1948",
        description:
          "IAESTE va néixer a Londres el 1948 i Espanya hi va entrar el 1951. Com va passar de deu països a més de 100 i com es van organitzar els comitès d'aquí.",
      },
    },
    tags: [tags.history],
    cover: "coverHistory",
    publishedAt: "2026-09-18T09:00:00.000Z",
    body: {
      es: [
        "IAESTE nació en enero de 1948 en el Imperial College de Londres. James Newby, responsable del comité de trabajo vacacional del college, reunió a organizaciones de diez países europeos para intercambiar estudiantes técnicos durante las vacaciones de verano. Eran los años de la reconstrucción, y la idea era tan práctica como política. Trabajar en otro país y volver.",
        { h2: "Los primeros años" },
        "España entró en 1951, tres años después de la fundación, y es uno de los miembros más antiguos. Al principio solo participaban las escuelas de Ingeniería Industrial de Madrid y Barcelona. Bilbao se organizó el mismo año, con el apoyo de la escuela de ingenieros y del colegio de ingenieros industriales. España acogió la conferencia anual en 1958, 1972 y 1997.",
        "En 1959, con una ayuda de la UNESCO, IAESTE salió de Europa hacia Asia, Sudamérica y África. En 1972 ya había 42 países miembros y cerca de 7000 intercambios al año.",
        { h2: "Las delegaciones" },
        "Con el crecimiento, los centros españoles se agruparon por zonas. Cataluña se constituyó como delegación en 1981, la primera con un modelo descentralizado, con sede en el Campus Nord de la UPC. Valencia se organizó como federación de asociaciones en 1986, con sede en la Universitat Politècnica de València, que hoy acoge también la Secretaría General. Andalucía nació en 1993, cuando estudiantes de Ingeniería Industrial de Málaga crearon un comité que después se extendió a Granada y Sevilla. Madrid, activa desde los años cincuenta, pasó de la escuela de aeronáuticos a la de telecomunicaciones.",
        { h2: "IAESTE hoy" },
        "En 1985 IAESTE celebró su estudiante número 200 000. En 1996 se creó la red de antiguos alumnos. En 2005 la asociación se registró en Luxemburgo como asociación sin ánimo de lucro, con estatus consultivo ante el Consejo Económico y Social de Naciones Unidas y la UNESCO. En 2020 abrió las prácticas remotas y en 2021 empezó a admitir estudiantes de países sin comité.",
        "Hoy IAESTE tiene presencia en más de 100 países, más de 3000 organizaciones acogen estudiantes y más de 374 000 han hecho una práctica desde 1948. En España, ocho comités locales y unos 300 voluntarios envían alrededor de 60 estudiantes cada año y reciben a otros tantos.",
        "El mecanismo es el mismo que en 1948. Una oferta por una plaza, y estudiantes que hacen el trabajo.",
      ],
      en: [
        "IAESTE was born in January 1948 at Imperial College London. James Newby, who ran the college's vacation work committee, brought together organisations from ten European countries to exchange technical students over the summer holidays. These were the years of reconstruction, and the idea was as practical as it was political. Work in another country and come back.",
        { h2: "The early years" },
        "Spain joined in 1951, three years after the founding, and is one of the oldest members. At first only the industrial engineering schools of Madrid and Barcelona took part. Bilbao organised the same year, with the backing of its engineering school and the industrial engineers' professional body. Spain hosted the annual conference in 1958, 1972 and 1997.",
        "In 1959, with a UNESCO grant, IAESTE left Europe for Asia, South America and Africa. By 1972 there were 42 member countries and close to 7,000 exchanges a year.",
        { h2: "The delegations" },
        "As it grew, the Spanish centres grouped by region. Catalonia became a delegation in 1981, the first with a decentralised model, based at the UPC's Campus Nord. Valencia organised as a federation of associations in 1986, based at the Universitat Politècnica de València, which today also hosts the General Secretariat. Andalusia was born in 1993, when industrial engineering students in Málaga started a committee that later spread to Granada and Seville. Madrid, active since the 1950s, moved from the aeronautics school to the telecommunications school.",
        { h2: "IAESTE today" },
        "In 1985 IAESTE celebrated its 200,000th student. In 1996 the alumni network was created. In 2005 the association registered in Luxembourg as a non-profit, with consultative status at the UN Economic and Social Council and UNESCO. In 2020 it opened remote internships and in 2021 it began accepting students from countries without a committee.",
        "Today IAESTE is present in more than 100 countries, more than 3,000 organisations host interns and more than 374,000 students have done an internship since 1948. In Spain, eight local committees and some 300 volunteers send around 60 students each year and welcome about as many.",
        "The mechanism is the same as in 1948. One offer for one place, and students doing the work.",
      ],
      ca: [
        "IAESTE va néixer el gener de 1948 a l'Imperial College de Londres. James Newby, responsable del comitè de feina de vacances del college, va reunir organitzacions de deu països europeus per intercanviar estudiants tècnics durant les vacances d'estiu. Eren els anys de la reconstrucció, i la idea era tan pràctica com política. Treballar en un altre país i tornar.",
        { h2: "Els primers anys" },
        "Espanya hi va entrar el 1951, tres anys després de la fundació, i és un dels membres més antics. Al principi només hi participaven les escoles d'Enginyeria Industrial de Madrid i Barcelona. Bilbao es va organitzar el mateix any, amb el suport de l'escola d'enginyers i del col·legi d'enginyers industrials. Espanya va acollir la conferència anual el 1958, el 1972 i el 1997.",
        "El 1959, amb una ajuda de la UNESCO, IAESTE va sortir d'Europa cap a l'Àsia, l'Amèrica del Sud i l'Àfrica. El 1972 ja hi havia 42 països membres i prop de 7000 intercanvis l'any.",
        { h2: "Les delegacions" },
        "A mesura que creixia, els centres espanyols es van agrupar per zones. Catalunya es va constituir com a delegació el 1981, la primera amb un model descentralitzat, amb seu al Campus Nord de la UPC. València es va organitzar com a federació d'associacions el 1986, amb seu a la Universitat Politècnica de València, que avui també acull la Secretaria General. Andalusia va néixer el 1993, quan estudiants d'Enginyeria Industrial de Màlaga van crear un comitè que després es va estendre a Granada i Sevilla. Madrid, activa des dels anys cinquanta, va passar de l'escola d'enginyeria aeronàutica a la de telecomunicacions.",
        { h2: "IAESTE avui" },
        "El 1985 IAESTE va celebrar el seu estudiant número 200 000. El 1996 es va crear la xarxa d'antics alumnes. El 2005 l'associació es va registrar a Luxemburg com a associació sense ànim de lucre, amb estatus consultiu davant el Consell Econòmic i Social de les Nacions Unides i la UNESCO. El 2020 va obrir les pràctiques en remot i el 2021 va començar a admetre estudiants de països sense comitè.",
        "Avui IAESTE és present en més de 100 països, més de 3000 organitzacions acullen estudiants i més de 374 000 n'han fet una pràctica des del 1948. A Espanya, vuit comitès locals i uns 300 voluntaris envien uns 60 estudiants cada any i en reben més o menys els mateixos.",
        "El mecanisme és el mateix que el 1948. Una oferta per una plaça, i estudiants que fan la feina.",
      ],
    },
  },
];
