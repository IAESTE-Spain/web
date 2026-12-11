import type { PostSeed } from "./post-seed";
import { STUDENT_FORM, tags } from "./post-seed";

/** How the exchange, the calendar, the auction and the fee work. */
export const programmePosts: PostSeed[] = [
  {
    slug: {
      es: "como-funciona-el-intercambio",
      en: "how-the-exchange-works",
      ca: "com-funciona-intercanvi",
    },
    title: {
      es: "Cómo funciona el intercambio de IAESTE",
      en: "How the IAESTE exchange works",
      ca: "Com funciona l'intercanvi d'IAESTE",
    },
    excerpt: {
      es: "Cada práctica que un comité consigue en su ciudad para un estudiante extranjero se cambia por una plaza en otro país. Así se reparten, y así te la ganas.",
      en: "Every internship a committee finds in its city for a foreign student is swapped for a place in another country. That is how places are shared, and how you earn one.",
      ca: "Cada pràctica que un comitè aconsegueix a la seva ciutat per a un estudiant estranger es canvia per una plaça en un altre país. Així es reparteixen, i així te la guanyes.",
    },
    seo: {
      es: {
        title: "Qué es IAESTE y cómo funciona",
        description:
          "IAESTE organiza prácticas pagadas en otros países para estudiantes universitarios. Te contamos de dónde salen las plazas y cómo se consigue una.",
      },
      en: {
        title: "What IAESTE is and how it works",
        description:
          "IAESTE arranges paid internships in other countries for university students. Here is where the places come from and what you do to get one.",
      },
      ca: {
        title: "Què és IAESTE i com funciona",
        description:
          "IAESTE organitza pràctiques pagades en altres països per a estudiants universitaris. T'expliquem d'on surten les places i com se n'aconsegueix una.",
      },
    },
    tags: [tags.students, tags.programme],
    cover: "coverExchange",
    publishedAt: "2026-09-01T09:00:00.000Z",
    body: {
      es: [
        "IAESTE es una asociación internacional sin ánimo de lucro que desde 1948 organiza prácticas remuneradas en el extranjero para universitarios, sobre todo de carreras técnicas, y en España la llevamos estudiantes voluntarios. Funciona como un intercambio entre países, así que cuántos estudiantes salen de España cada año depende de cuántas prácticas consiguen los comités en empresas españolas. Alrededor de 60 se van cada año, y otros tantos vienen.",
        { h2: "Una oferta por una plaza" },
        "Entre octubre y diciembre, los comités locales visitan empresas, laboratorios y departamentos universitarios de su ciudad y les piden una práctica para un estudiante extranjero. La empresa rellena la oferta con el campo de estudios, el nivel, los idiomas, la duración, las fechas y la remuneración.",
        "En la tercera semana de enero, la Secretaría General lleva todas las ofertas a la conferencia anual de IAESTE, donde se reúnen delegados de más de 80 países. Allí cada oferta española se cambia, una por una, por una oferta de otro país. Nunca se regalan plazas. Si un centro aporta cinco prácticas, cinco plazas vuelven para sus estudiantes.",
        { h2: "De la conferencia a tu comité" },
        "Las plazas que vuelven se reparten entre los centros en la subasta nacional de febrero, por especialidades. Después, cada comité decide en qué orden eligen sus miembros. El criterio es el trabajo hecho durante el curso. Quien ha traído empresas, recibido estudiantes o llevado las cuentas elige antes.",
        { h2: "Tú, la plataforma y la empresa" },
        "Con la plaza asignada, preparas tu candidatura en la plataforma de intercambio de IAESTE. Tu comité la revisa y la envía al país de destino, que la pasa a la empresa. La empresa tiene la última palabra. Hasta que te acepte, no puedes contactarla directamente.",
        "Si te acepta, el comité de IAESTE del país de destino se ocupa de tu alojamiento y de recogerte al llegar. Tú te ocupas del viaje, el seguro y, si hace falta, el visado.",
        { h2: "Por qué funciona así" },
        "El intercambio uno por uno mantiene el programa equilibrado desde 1948. Cada país recibe tantos estudiantes como envía, las empresas reciben candidatos ya filtrados y los estudiantes saben que la plaza depende de lo que hacen, no de a quién conocen.",
        [
          "Si quieres irte, el primer paso es entrar en el comité de tu universidad. ",
          { text: "Déjanos tus datos", href: STUDENT_FORM },
          " y te ponemos en contacto con él, y si en tu universidad todavía no hay, te ayudamos a encontrar uno cerca o a crear uno nuevo.",
        ],
      ],
      en: [
        "IAESTE is an international non-profit association that since 1948 has arranged paid internships abroad for university students, mostly on technical degrees, and in Spain it is run by student volunteers. It works as an exchange between countries, so how many students leave Spain each year depends on how many internships the committees secure at Spanish companies. Around 60 go each year, and about as many arrive.",
        { h2: "One offer for one place" },
        "Between October and December, local committees visit companies, labs and university departments in their city and ask for an internship for a foreign student. The company fills in the offer with the field of study, the level, the languages, the duration, the dates and the pay.",
        "In the third week of January, the General Secretariat takes every offer to the IAESTE annual conference, where delegates from more than 80 countries meet. There each Spanish offer is swapped, one for one, for an offer from another country. Places are never given away. If a centre brings five internships, five places come back for its students.",
        { h2: "From the conference to your committee" },
        "The places that come back are shared among the centres at the national auction in February, by field. Then each committee decides the order in which its members choose. The criterion is the work done during the year. Whoever brought in companies, welcomed students or kept the books chooses first.",
        { h2: "You, the platform and the employer" },
        "With a place assigned, you prepare your application on the IAESTE exchange platform. Your committee checks it and sends it to the host country, which passes it to the employer. The employer has the final say. Until they accept you, you cannot contact them directly.",
        "If they accept you, the IAESTE committee in the host country takes care of your housing and meets you when you land. You take care of travel, insurance and, if needed, the visa.",
        { h2: "Why it works this way" },
        "The one-for-one exchange has kept the programme balanced since 1948. Each country receives as many students as it sends, employers get candidates already screened, and students know the place depends on what they do, not on who they know.",
        [
          "If you want to go, the first step is joining the committee at your university. ",
          { text: "Leave your details", href: STUDENT_FORM },
          " and we will put you in touch with it, and if your university does not have one yet, we will help you find one nearby or start a new one.",
        ],
      ],
      ca: [
        "IAESTE és una associació internacional sense ànim de lucre que des del 1948 organitza pràctiques remunerades a l'estranger per a universitaris, sobretot d'estudis tècnics, i a Espanya la portem estudiants voluntaris. Funciona com un intercanvi entre països, de manera que quants estudiants surten d'Espanya cada any depèn de quantes pràctiques aconsegueixen els comitès en empreses espanyoles. Cada any en marxen uns 60, i en venen uns altres tants.",
        { h2: "Una oferta per una plaça" },
        "Entre octubre i desembre, els comitès locals visiten empreses, laboratoris i departaments universitaris de la seva ciutat i els demanen una pràctica per a un estudiant estranger. L'empresa omple l'oferta amb el camp d'estudis, el nivell, els idiomes, la durada, les dates i la remuneració.",
        "La tercera setmana de gener, la Secretaria General porta totes les ofertes a la conferència anual d'IAESTE, on es reuneixen delegats de més de 80 països. Allà cada oferta espanyola es canvia, una per una, per una oferta d'un altre país. Mai no es regalen places. Si un centre aporta cinc pràctiques, tornen cinc places per als seus estudiants.",
        { h2: "De la conferència al teu comitè" },
        "Les places que tornen es reparteixen entre els centres a la subhasta nacional de febrer, per especialitats. Després, cada comitè decideix en quin ordre trien els seus membres. El criteri és la feina feta durant el curs. Qui ha portat empreses, ha acollit estudiants o ha dut els comptes tria abans.",
        { h2: "Tu, la plataforma i l'empresa" },
        "Amb la plaça assignada, prepares la teva candidatura a la plataforma d'intercanvi d'IAESTE. El teu comitè la revisa i l'envia al país de destinació, que la fa arribar a l'empresa. L'empresa té l'última paraula. Fins que no t'accepti, no t'hi pots posar en contacte directament.",
        "Si t'accepta, el comitè d'IAESTE del país de destinació s'encarrega del teu allotjament i de recollir-te quan arribis. Tu t'encarregues del viatge, l'assegurança i, si cal, el visat.",
        { h2: "Per què funciona així" },
        "L'intercanvi un per un manté el programa equilibrat des del 1948. Cada país rep tants estudiants com n'envia, les empreses reben candidats ja filtrats i els estudiants saben que la plaça depèn del que fan, no de qui coneixen.",
        [
          "Si vols marxar, el primer pas és entrar al comitè de la teva universitat. ",
          { text: "Deixa'ns les teves dades", href: STUDENT_FORM },
          " i t'hi posem en contacte, i si a la teva universitat encara no n'hi ha, t'ajudem a trobar-ne un a prop o a crear-ne un de nou.",
        ],
      ],
    },
  },
  {
    slug: {
      es: "calendario-de-la-campana",
      en: "the-campaign-calendar",
      ca: "calendari-de-la-campanya",
    },
    title: {
      es: "El calendario de una campaña, mes a mes",
      en: "The campaign calendar, month by month",
      ca: "El calendari d'una campanya, mes a mes",
    },
    excerpt: {
      es: "De las sesiones informativas de septiembre a los vuelos de verano. Qué pasa cada mes en IAESTE España y qué plazos no puedes dejar pasar.",
      en: "From the September information sessions to the summer flights. What happens each month at IAESTE Spain and which deadlines you cannot miss.",
      ca: "De les sessions informatives de setembre als vols d'estiu. Què passa cada mes a IAESTE Espanya i quins terminis no pots deixar passar.",
    },
    seo: {
      es: {
        title: "Plazos para irte de prácticas al extranjero",
        description:
          "Cuándo apuntarte, cuándo se reparten las plazas y cuándo te vas. El calendario de un curso en IAESTE, de septiembre a las prácticas de verano.",
      },
      en: {
        title: "Deadlines for an internship abroad",
        description:
          "When to sign up, when places are shared out and when you leave. A year at IAESTE, month by month, from September to the summer internships.",
      },
      ca: {
        title: "Terminis per marxar de pràctiques a fora",
        description:
          "Quan t'has d'apuntar, quan es reparteixen les places i quan marxes. El calendari d'un curs a IAESTE, des del setembre fins a les pràctiques d'estiu.",
      },
    },
    tags: [tags.students, tags.programme],
    cover: "coverCalendar",
    publishedAt: "2026-09-03T09:00:00.000Z",
    body: {
      es: [
        "Una campaña de IAESTE España dura un curso entero. Empieza en septiembre y termina cuando el último estudiante vuelve de su práctica. Estas son las fechas que se repiten cada año.",
        { h2: "Septiembre" },
        "Sesiones informativas en las escuelas y facultades. Los comités reclutan voluntarios y la Secretaría General envía a los centros la lista de empresas que colaboraron el año anterior. Cada centro tiene derecho a renovar sus propias empresas.",
        { h2: "Octubre a diciembre" },
        "Captación de ofertas. Los voluntarios visitan empresas y consiguen que rellenen la oferta de práctica. Las ofertas se entregan a la Secretaría General a mediados de diciembre. En noviembre se reúne la Asamblea General Ordinaria, donde cada centro tiene un voto y se aprueban las normas y las cuentas.",
        { h2: "Enero" },
        "Segundo plazo de entrega hasta mediados de mes, con menos puntos. En la tercera semana, la conferencia anual de IAESTE. La comisión de intercambio de España cambia las ofertas españolas con los demás países, una por una.",
        { h2: "Febrero" },
        "La Secretaría General publica las puntuaciones y el orden de elección, y los centros pueden reclamar. En la tercera semana, la subasta nacional reparte las plazas traídas por especialidades. A finales de mes, los comités nominan a sus estudiantes y estos pagan la cuota.",
        { h2: "Marzo y abril" },
        "Los estudiantes preparan la documentación y los comités la envían a través de la plataforma de intercambio. Las empresas extranjeras reciben las candidaturas y responden. Las empresas españolas reciben, a su vez, las candidaturas de los estudiantes extranjeros.",
        { h2: "Mayo y junio" },
        "Se cierran las aceptaciones, los visados y el alojamiento. Los comités preparan la recepción de los estudiantes que llegan a España.",
        { h2: "De julio en adelante" },
        "Las prácticas. La mayoría duran entre 8 y 12 semanas en verano, pero pueden empezar en cualquier momento entre junio y diciembre. Los comités organizan el programa social para los estudiantes que están en su ciudad.",
        [
          "Si quieres irte el verano que viene, cuenta hacia atrás. Tienes que estar en tu comité en septiembre u octubre, y el trabajo que hagas hasta diciembre es el que decide tu orden en febrero. ",
          { text: "Déjanos tus datos", href: STUDENT_FORM },
          " y te ponemos en contacto con tu comité.",
        ],
      ],
      en: [
        "An IAESTE Spain campaign lasts a whole academic year. It starts in September and ends when the last student comes back from their internship. These are the dates that repeat every year.",
        { h2: "September" },
        "Information sessions at the schools and faculties. Committees recruit volunteers and the General Secretariat sends the centres the list of companies that took part the previous year. Each centre has the right to renew its own companies.",
        { h2: "October to December" },
        "Collecting offers. Volunteers visit companies and get them to fill in the internship offer. Offers are handed in to the General Secretariat by mid-December. In November the Ordinary General Assembly meets, where each centre has one vote and the rules and accounts are approved.",
        { h2: "January" },
        "A second deadline until the middle of the month, with fewer points. In the third week, the IAESTE annual conference. Spain's exchange team swaps the Spanish offers with the other countries, one for one.",
        { h2: "February" },
        "The General Secretariat publishes the scores and the order of choice, and centres can appeal. In the third week, the national auction shares out the places brought back, by field. At the end of the month, committees nominate their students and the students pay the fee.",
        { h2: "March and April" },
        "Students prepare their documents and committees send them through the exchange platform. Foreign employers receive the applications and answer. Spanish companies receive, in turn, the applications of foreign students.",
        { h2: "May and June" },
        "Acceptances, visas and housing are settled. Committees prepare to welcome the students arriving in Spain.",
        { h2: "July onwards" },
        "The internships. Most last between 8 and 12 weeks in summer, but they can start at any time between June and December. Committees run the social programme for the students in their city.",
        [
          "If you want to go next summer, count backwards. You need to be in your committee by September or October, and the work you do until December is what decides your turn in February. ",
          { text: "Leave your details", href: STUDENT_FORM },
          " and we will put you in touch with your committee.",
        ],
      ],
      ca: [
        "Una campanya d'IAESTE Espanya dura un curs sencer. Comença al setembre i acaba quan l'últim estudiant torna de la seva pràctica. Aquestes són les dates que es repeteixen cada any.",
        { h2: "Setembre" },
        "Sessions informatives a les escoles i facultats. Els comitès recluten voluntaris i la Secretaria General envia als centres la llista d'empreses que hi van col·laborar l'any anterior. Cada centre té dret a renovar les seves pròpies empreses.",
        { h2: "D'octubre a desembre" },
        "Captació d'ofertes. Els voluntaris visiten empreses i aconsegueixen que omplin l'oferta de pràctica. Les ofertes es lliuren a la Secretaria General a mitjan desembre. Al novembre es reuneix l'Assemblea General Ordinària, on cada centre té un vot i s'aproven les normes i els comptes.",
        { h2: "Gener" },
        "Segon termini de lliurament fins a mitjan mes, amb menys punts. La tercera setmana, la conferència anual d'IAESTE. La comissió d'intercanvi d'Espanya canvia les ofertes espanyoles amb els altres països, una per una.",
        { h2: "Febrer" },
        "La Secretaria General publica les puntuacions i l'ordre d'elecció, i els centres poden reclamar. La tercera setmana, la subhasta nacional reparteix per especialitats les places aconseguides. A final de mes, els comitès nominen els seus estudiants i aquests paguen la quota.",
        { h2: "Març i abril" },
        "Els estudiants preparen la documentació i els comitès l'envien a través de la plataforma d'intercanvi. Les empreses estrangeres reben les candidatures i responen. Les empreses espanyoles reben, per la seva banda, les candidatures dels estudiants estrangers.",
        { h2: "Maig i juny" },
        "Es tanquen les acceptacions, els visats i l'allotjament. Els comitès preparen la recepció dels estudiants que arriben a Espanya.",
        { h2: "A partir de juliol" },
        "Les pràctiques. La majoria duren entre 8 i 12 setmanes a l'estiu, però poden començar en qualsevol moment entre juny i desembre. Els comitès organitzen el programa social per als estudiants que són a la seva ciutat.",
        [
          "Si vols marxar l'estiu vinent, compta enrere. Has de ser al teu comitè al setembre o a l'octubre, i la feina que facis fins al desembre és la que decideix el teu torn al febrer. ",
          { text: "Deixa'ns les teves dades", href: STUDENT_FORM },
          " i et posem en contacte amb el teu comitè.",
        ],
      ],
    },
  },
  {
    slug: {
      es: "la-subasta-explicada",
      en: "the-national-auction-explained",
      ca: "la-subhasta-explicada",
    },
    title: {
      es: "La subasta nacional de prácticas, explicada",
      en: "The national internship auction, explained",
      ca: "La subhasta nacional de pràctiques, explicada",
    },
    excerpt: {
      es: "Cómo se puntúa cada oferta, cómo se calcula cuántas plazas le tocan a cada centro y en qué orden se eligen.",
      en: "How each offer is scored, how the number of places per centre is worked out and in what order they are chosen.",
      ca: "Com es puntua cada oferta, com es calcula quantes places toquen a cada centre i en quin ordre es trien.",
    },
    seo: {
      es: {
        title: "Cómo se reparten las plazas de prácticas",
        description:
          "Las plazas en el extranjero se reparten en febrero según las ofertas que ha conseguido cada comité. Cómo se puntúan y quién elige primero.",
      },
      en: {
        title: "How internship places are shared out",
        description:
          "Places abroad are shared out in February according to the offers each committee has brought in. How they are scored and who chooses first.",
      },
      ca: {
        title: "Com es reparteixen les places de pràctiques",
        description:
          "Les places a l'estranger es reparteixen al febrer segons les ofertes que ha aconseguit cada comitè. Com es puntuen i qui tria primer.",
      },
    },
    tags: [tags.students, tags.committees],
    cover: "coverAuction",
    publishedAt: "2026-09-05T09:00:00.000Z",
    body: {
      es: [
        "La subasta es la reunión de febrero en la que los centros de IAESTE España se reparten las prácticas traídas de la conferencia internacional. No se puja con dinero. Se elige por turnos, y el orden lo marcan las ofertas que cada centro aportó.",
        { h2: "Cada oferta tiene puntos" },
        "Una oferta entregada en plazo vale 200 puntos. A partir de ahí suma o resta según sus condiciones. Una práctica que cae entera en julio, agosto o septiembre suma 30. Una de 8 a 13 semanas suma 20, y una de 14 a 16 suma 10. Más de 21 semanas resta. Pedir francés, alemán o portugués resta 30, y pedir español obligatorio resta entre 20 y 40 según el nivel. Restringir la oferta a un solo país resta 50. Un sueldo por encima del mínimo suma un punto por cada cinco euros semanales, hasta 15.",
        "Las ofertas del segundo plazo, las de enero, no cuentan como aportadas, pero sí compensan penalizaciones del centro.",
        { h2: "Cuántas plazas le tocan a cada centro" },
        "Para cada especialidad, la Secretaría General calcula las plazas de cada centro con una fórmula. Se parte de las ofertas aportadas y se restan las que no se intercambiaron, las que empresas españolas cancelaron el año anterior y las renuncias o rechazos de estudiantes del centro. Se suman las cancelaciones que sufrieron sus estudiantes en el extranjero, los errores de tramitación que no fueron culpa del centro y, si sobran plazas, el reparto del superávit.",
        "Si de la conferencia vuelven menos plazas de las que suman todos los derechos, las bonificaciones se recortan hasta cuadrar. Si vuelven más, se reparten una a una entre los centros por orden de mérito.",
        { h2: "El orden de elección" },
        "Dentro de cada especialidad elige primero el centro con la oferta de mayor puntuación. Si hay empate, el que tiene mayor proporción de plazas pendientes, luego el que tiene más plazas pendientes, luego el que tiene más plazas en total, luego el factor R, que combina la puntuación media y el número de ofertas de primer plazo del año anterior. Si sigue el empate, sorteo público.",
        "Una vez publicado el orden definitivo no se cambia.",
        { h2: "Y dentro del comité" },
        "Cada centro decide después quién de sus miembros ocupa cada plaza. El orden habitual es el delegado, el subdelegado, los colaboradores según sus puntos por el trabajo hecho y, por último, sorteo entre quienes no tienen puntos. Cada comité publica su baremo. En Málaga, por ejemplo, la mitad de los puntos de un colaborador que no se va se guardan para el año siguiente.",
        "Después de la subasta, cada centro tiene un plazo para nominar a su estudiante y enviar la documentación. Si el estudiante nominado no cumple el perfil o renuncia, el centro recibe una penalización para la campaña siguiente.",
      ],
      en: [
        "The auction is the February meeting where the centres of IAESTE Spain share out the internships brought back from the international conference. Nobody bids money. Centres choose in turns, and the order is set by the offers each one contributed.",
        { h2: "Every offer has points" },
        "An offer handed in on time is worth 200 points. From there it gains or loses points depending on its conditions. An internship that falls entirely in July, August or September gains 30. One of 8 to 13 weeks gains 20, and one of 14 to 16 gains 10. More than 21 weeks loses points. Requiring French, German or Portuguese loses 30, and requiring Spanish loses between 20 and 40 depending on the level. Restricting the offer to a single country loses 50. Pay above the minimum gains one point for every five euros a week, up to 15.",
        "Offers from the second deadline, in January, do not count as contributed, but they do offset the centre's penalties.",
        { h2: "How many places each centre gets" },
        "For each field, the General Secretariat works out each centre's places with a formula. It starts from the offers contributed and subtracts those that were not exchanged, those Spanish companies cancelled the previous year and the withdrawals or rejections of the centre's students. It adds the cancellations its students suffered abroad, processing errors that were not the centre's fault and, if places are left over, a share of the surplus.",
        "If fewer places come back from the conference than all the entitlements add up to, bonuses are trimmed until it balances. If more come back, they are shared one by one among the centres in order of merit.",
        { h2: "The order of choice" },
        "Within each field, the centre with the highest-scoring offer chooses first. On a tie, the one with the largest share of places still to choose, then the one with the most places still to choose, then the one with the most places in total, then the R factor, which combines the average score and the number of first-deadline offers from the previous year. If still tied, a public draw.",
        "Once the final order is published it does not change.",
        { h2: "And inside the committee" },
        "Each centre then decides which of its members takes each place. The usual order is the delegate, the sub-delegate, the collaborators by their points for the work done and, last, a draw among those without points. Each committee publishes its scale. In Málaga, for example, half the points of a collaborator who does not go are kept for the following year.",
        "After the auction, each centre has a deadline to nominate its student and send the documents. If the nominated student does not meet the profile or withdraws, the centre receives a penalty for the next campaign.",
      ],
      ca: [
        "La subhasta és la reunió de febrer en què els centres d'IAESTE Espanya es reparteixen les pràctiques obtingudes a la conferència internacional. No s'hi puja amb diners. Es tria per torns, i l'ordre el marquen les ofertes que va aportar cada centre.",
        { h2: "Cada oferta té punts" },
        "Una oferta lliurada dins de termini val 200 punts. A partir d'aquí en suma o en resta segons les seves condicions. Una pràctica que cau del tot dins de juliol, agost o setembre en suma 30. Una de 8 a 13 setmanes en suma 20, i una de 14 a 16 en suma 10. Més de 21 setmanes en resta. Demanar francès, alemany o portuguès en resta 30, i demanar castellà obligatori en resta entre 20 i 40 segons el nivell. Restringir l'oferta a un sol país en resta 50. Un sou per sobre del mínim suma un punt per cada cinc euros setmanals, fins a 15.",
        "Les ofertes del segon termini, les de gener, no compten com a aportades, però sí que compensen penalitzacions del centre.",
        { h2: "Quantes places toquen a cada centre" },
        "Per a cada especialitat, la Secretaria General calcula les places de cada centre amb una fórmula. Es parteix de les ofertes aportades i es resten les que no es van intercanviar, les que empreses espanyoles van cancel·lar l'any anterior i les renúncies o els rebuigs d'estudiants del centre. S'hi sumen les cancel·lacions que van patir els seus estudiants a l'estranger, els errors de tramitació que no van ser culpa del centre i, si sobren places, el repartiment del superàvit.",
        "Si de la conferència tornen menys places de les que sumen tots els drets, les bonificacions es retallen fins que quadri. Si en tornen més, es reparteixen una a una entre els centres per ordre de mèrit.",
        { h2: "L'ordre d'elecció" },
        "Dins de cada especialitat tria primer el centre amb l'oferta de puntuació més alta. Si hi ha empat, el que té una proporció més alta de places pendents, després el que té més places pendents, després el que té més places en total i després el factor R, que combina la puntuació mitjana i el nombre d'ofertes de primer termini de l'any anterior. Si l'empat continua, sorteig públic.",
        "Un cop publicat l'ordre definitiu, ja no es canvia.",
        { h2: "I dins del comitè" },
        "Després, cada centre decideix quin dels seus membres ocupa cada plaça. L'ordre habitual és el delegat, el subdelegat, els col·laboradors segons els punts per la feina feta i, finalment, un sorteig entre els que no tenen punts. Cada comitè publica el seu barem. A Màlaga, per exemple, la meitat dels punts d'un col·laborador que no marxa es guarden per a l'any següent.",
        "Després de la subhasta, cada centre té un termini per nominar el seu estudiant i enviar la documentació. Si l'estudiant nominat no s'ajusta al perfil o hi renuncia, el centre rep una penalització per a la campanya següent.",
      ],
    },
  },
  {
    slug: {
      es: "cuanto-cuesta-irse-con-iaeste",
      en: "what-an-iaeste-internship-costs",
      ca: "quant-costa-marxar-amb-iaeste",
    },
    title: {
      es: "Cuánto cuesta irse con IAESTE y qué incluye",
      en: "What an IAESTE internship costs and what it includes",
      ca: "Quant costa marxar amb IAESTE i què inclou",
    },
    excerpt: {
      es: "La cuota, lo que te devuelven según el caso, lo que pagas tú y lo que paga la empresa.",
      en: "The fee, what you get back in each case, what you pay and what the employer pays.",
      ca: "La quota, el que et tornen segons el cas, el que pagues tu i el que paga l'empresa.",
    },
    seo: {
      es: {
        title: "Cuánto cuestan las prácticas en el extranjero",
        description:
          "La cuota de estudiante es de 220 € y las prácticas son pagadas. Qué incluye la cuota, cuándo te la devuelven y qué gastos corren de tu cuenta.",
      },
      en: {
        title: "What an internship abroad costs",
        description:
          "The student fee is 220 € and the internships are paid. What the fee includes, when you get it back and which expenses you cover yourself.",
      },
      ca: {
        title: "Quant costen les pràctiques a l'estranger",
        description:
          "La quota d'estudiant és de 220 € i les pràctiques són pagades. Què inclou la quota, quan te la tornen i quines despeses van a càrrec teu.",
      },
    },
    tags: [tags.students],
    cover: "coverCost",
    publishedAt: "2026-09-08T09:00:00.000Z",
    body: {
      es: [
        "Irse de prácticas con IAESTE tiene un coste fijo y unos gastos variables. Aquí están todos, con las reglas de devolución.",
        { h2: "La cuota de estudiante" },
        "Son 220 €, que cubren la tramitación de tu candidatura y su envío al país de destino. Se paga cuando tu comité te nomina, a finales de febrero o principios de marzo. La Comisión Permanente fija el importe y la Asamblea General lo aprueba cada año.",
        [
          "Si tu centro no es miembro de IAESTE España, ",
          { text: "escríbenos", href: STUDENT_FORM },
          " y vemos juntos qué opciones hay.",
        ],
        { h2: "Cuándo te la devuelven" },
        {
          ul: [
            "El 100 % si la empresa cancela la práctica por cualquier motivo que no sea tu adecuación al perfil.",
            "El 100 % si 15 días antes del inicio (25 fuera de Europa o si necesitas visado) no has recibido respuesta y decides darte de baja por escrito.",
            "El 100 % si la cancelación se debe a un error de intercambio o de tramitación ajeno a ti.",
            "El 50 % si renuncias con 45 días o más de antelación sobre la fecha de inicio que pusiste en tu candidatura.",
            "Nada si renuncias con menos de 45 días, o si la empresa te rechaza por no cumplir los requisitos de la oferta.",
          ],
        },
        "Si te cancelan, tu comité puede presentar a otra persona con 45 días de antelación, y el comité de destino puede ofrecerte otra práctica en el mismo país. Si aceptas esa recolocación, pierdes la devolución.",
        { h2: "Lo que pagas tú" },
        {
          ul: [
            "El viaje de ida y vuelta.",
            "El seguro de viaje, salud, accidentes y responsabilidad civil para toda la estancia. Es obligatorio. Recomendamos Swisscare.",
            "El visado o permiso de trabajo, si tu destino lo pide, y sus tasas.",
            "Los primeros gastos hasta que cobres. El primer pago llega como máximo seis semanas después de empezar, así que lleva dinero para ese tiempo.",
          ],
        },
        { h2: "Lo que paga la empresa" },
        "Una ayuda mensual calculada con el coste de vida del país de destino que cubre al menos alojamiento, comida y transporte local. Cada oferta indica la cantidad y la forma de pago. Algunas empresas pagan más del mínimo, y a veces ofrecen alojamiento o comidas, que se descuentan de la ayuda. IAESTE no da becas ni cobra a la empresa.",
        { h2: "Lo que hacen tu comité y el de destino" },
        "Tu comité tramita la candidatura. El comité del país de destino te busca alojamiento, te recoge, te acompaña el primer día y organiza el programa social. Todo eso va incluido en la cuota.",
      ],
      en: [
        "An IAESTE internship has one fixed cost and some variable expenses. Here are all of them, with the refund rules.",
        { h2: "The student fee" },
        "It is 220 €, which covers processing your application and sending it to the host country. You pay it when your committee nominates you, in late February or early March. The Standing Committee sets the amount and the General Assembly approves it every year.",
        [
          "If your centre is not a member of IAESTE Spain, ",
          { text: "write to us", href: STUDENT_FORM },
          " and we will look at the options together.",
        ],
        { h2: "When you get it back" },
        {
          ul: [
            "100% if the employer cancels the internship for any reason other than your fit with the profile.",
            "100% if 15 days before the start (25 outside Europe or if you need a visa) you have had no answer and you withdraw in writing.",
            "100% if the cancellation is due to an exchange or processing error that was not yours.",
            "50% if you withdraw 45 days or more before the start date you put in your application.",
            "Nothing if you withdraw with less than 45 days to go, or if the employer rejects you for not meeting the offer's requirements.",
          ],
        },
        "If you are cancelled, your committee can nominate someone else with 45 days' notice, and the host committee may offer you another internship in the same country. If you accept that relocation, you forgo the refund.",
        { h2: "What you pay" },
        {
          ul: [
            "The return trip.",
            "Travel, health, accident and liability insurance for the whole stay. It is compulsory. We recommend Swisscare.",
            "The visa or work permit, if your destination requires one, and its fees.",
            "Your first expenses until you get paid. The first payment arrives within six weeks of starting, so bring money for that time.",
          ],
        },
        { h2: "What the employer pays" },
        "A monthly allowance based on the host country's cost of living that covers at least housing, food and local transport. Each offer states the amount and how it is paid. Some employers pay more than the minimum, and some provide housing or meals, which are deducted from the allowance. IAESTE gives no scholarships and charges the employer nothing.",
        { h2: "What your committee and the host committee do" },
        "Your committee processes the application. The committee in the host country finds you housing, meets you, goes with you on your first day and runs the social programme. All of that is included in the fee.",
      ],
      ca: [
        "Marxar de pràctiques amb IAESTE té un cost fix i unes despeses variables. Aquí les tens totes, amb les regles de devolució.",
        { h2: "La quota d'estudiant" },
        "Són 220 €, que cobreixen la tramitació de la teva candidatura i l'enviament al país de destinació. Es paga quan el teu comitè et nomina, a final de febrer o a principi de març. La Comissió Permanent fixa l'import i l'Assemblea General l'aprova cada any.",
        [
          "Si el teu centre no és membre d'IAESTE Espanya, ",
          { text: "escriu-nos", href: STUDENT_FORM },
          " i mirem junts quines opcions hi ha.",
        ],
        { h2: "Quan te la tornen" },
        {
          ul: [
            "El 100 % si l'empresa cancel·la la pràctica per qualsevol motiu que no sigui la teva adequació al perfil.",
            "El 100 % si 15 dies abans de l'inici (25 fora d'Europa o si necessites visat) no has rebut resposta i decideixes donar-te de baixa per escrit.",
            "El 100 % si la cancel·lació es deu a un error d'intercanvi o de tramitació aliè a tu.",
            "El 50 % si hi renuncies amb 45 dies o més d'antelació respecte a la data d'inici que vas posar a la candidatura.",
            "Res si hi renuncies amb menys de 45 dies, o si l'empresa et rebutja per no complir els requisits de l'oferta.",
          ],
        },
        "Si et cancel·len la pràctica, el teu comitè pot presentar una altra persona amb 45 dies d'antelació, i el comitè de destinació et pot oferir una altra pràctica al mateix país. Si acceptes aquesta recol·locació, perds la devolució.",
        { h2: "El que pagues tu" },
        {
          ul: [
            "El viatge d'anada i tornada.",
            "L'assegurança de viatge, salut, accidents i responsabilitat civil per a tota l'estada. És obligatòria. Recomanem Swisscare.",
            "El visat o el permís de treball, si la teva destinació ho demana, i les taxes corresponents.",
            "Les primeres despeses fins que cobris. El primer pagament arriba com a màxim sis setmanes després de començar, així que porta diners per a aquest temps.",
          ],
        },
        { h2: "El que paga l'empresa" },
        "Una ajuda mensual calculada segons el cost de la vida del país de destinació que cobreix, com a mínim, l'allotjament, el menjar i el transport local. Cada oferta indica la quantitat i la forma de pagament. Algunes empreses paguen més del mínim, i de vegades ofereixen allotjament o àpats, que es descompten de l'ajuda. IAESTE no dona beques ni cobra res a l'empresa.",
        { h2: "El que fan el teu comitè i el de destinació" },
        "El teu comitè tramita la candidatura. El comitè del país de destinació et busca allotjament, et recull, t'acompanya el primer dia i organitza el programa social. Tot això està inclòs a la quota.",
      ],
    },
  },
];
