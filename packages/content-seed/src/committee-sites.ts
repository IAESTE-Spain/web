/**
 * Copy for the committee sites the seed creates, in Spanish, English and
 * Catalan, as sections in page order.
 * Only facts the committee publishes itself on its site and profiles
 * (`committees.md`). No people: a committee enters its team in the admin.
 * Images are named on the Spanish copy only; every language shares them.
 */

import type { Link, PageCopy } from "./committee-copy";
import { lleidaCarousel, lleidaLogos } from "./committee-gallery";

export interface CommitteeSiteCopy {
  home: PageCopy;
  about: PageCopy;
  join: PageCopy;
}

export interface CommitteeSiteSeed {
  /** Slug of a committee in `committees.ts`. */
  committeeSlug: string;
  es: CommitteeSiteCopy;
  en: CommitteeSiteCopy;
  ca: CommitteeSiteCopy;
}

const joinLink = (label: string): Link => ({
  label,
  type: "internal",
  page: "join",
});

const lleidaEmail = (label: string): Link => ({
  label,
  type: "external",
  url: "mailto:iaeste@udl.cat",
});

export const committeeSites: CommitteeSiteSeed[] = [
  {
    committeeSlug: "lleida",
    es: {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          heading: "Prácticas en el extranjero desde Lleida",
          subheading:
            "Somos el comité local de IAESTE en la Universitat de Lleida. Buscamos prácticas en empresas de Lleida para estudiantes de otros países y, a cambio, plazas fuera para estudiantes de la UdL.",
          primaryCta: joinLink("Únete al comité"),
          image: "lleidaHero",
        },
        sections: [
          {
            blockType: "figures",
            stats: [
              { value: "2007", label: "año en que nació el comité" },
              { value: "5", label: "equipos en los que puedes ayudar" },
              {
                value: "2025",
                label: "año en que Lleida acogió la asamblea de IAESTE España",
              },
            ],
          },
          {
            blockType: "exchange",
            heading: "Por cada estudiante que se va, acogemos a uno de fuera",
            intro:
              "Cada práctica que conseguimos en una empresa de Lleida para un estudiante extranjero abre una plaza en otro país para alguien de la UdL. Cuando llega, le ayudamos con el visado, el alojamiento y los trámites.",
            linkLabel: "Conoce el comité",
          },
          { blockType: "upcomingEvents" },
          { blockType: "experiences" },
          { blockType: "latestPosts" },
          {
            blockType: "ctaBand",
            heading: "¿Estudias en la UdL?",
            body: "Pásate por el despacho 3.06 de la calle de Jaume II, 71, en el campus de Cappont, o escríbenos y te contamos cómo funciona.",
            button: lleidaEmail("Escríbenos"),
            image: "lleidaAuctionDinner",
          },
        ],
      },
      about: {
        hero: {
          heading: "Quiénes somos",
          subheading:
            "El comité local de IAESTE en la Universitat de Lleida desde 2007.",
          image: "lleidaAssemblyDinner",
        },
        sections: [
          {
            blockType: "imageText",
            heading: "Un comité de estudiantes de la UdL",
            body: [
              "IAESTE LC Lleida es el comité local de IAESTE en la Universitat de Lleida y forma parte de IAESTE España. Lo formamos estudiantes voluntarios de la UdL.",
              "El comité nació en 2007 en el Consejo de Estudiantes de la Escuela Politécnica Superior, que empezó a contactar con empresas de la zona para abrir el programa a todos los estudiantes de la universidad. Años antes, la antigua Escuela Universitaria Politécnica ya había intentado entrar en IAESTE, pero aquel intento no encontró estudiantes que lo llevaran.",
              "Hoy buscamos empresas de Lleida que acojan a estudiantes de otros países. Por cada uno que llega, un estudiante de la UdL puede irse de prácticas fuera. A quien llega le ayudamos con el visado, el alojamiento y los papeles, y cuando podemos organizamos salidas con otros estudiantes de intercambio.",
              "Nos apoyan la Universitat de Lleida, Alumni UdL, la Diputació de Lleida y el Ajuntament de Lleida.",
              "Nos encuentras en el despacho 3.06 de la calle de Jaume II, 71, en el campus de Cappont, en iaeste@udl.cat y en el 973 70 33 64.",
            ],
            image: "lleidaAssembly",
          },
          lleidaCarousel.es,
          {
            blockType: "team",
            heading: "El equipo",
            intro: "Las personas que llevan el comité este curso.",
          },
          lleidaLogos.es,
          { blockType: "contact" },
          { blockType: "ctaBand" },
        ],
      },
      join: {
        hero: {
          heading: "Únete al comité",
          subheading:
            "Si estudias en la Universitat de Lleida, puedes formar parte de IAESTE Lleida. Al empezar el curso abrimos inscripciones y cada persona elige el equipo en el que quiere ayudar.",
          image: "lleidaAuctionZaragoza",
        },
        sections: [
          {
            blockType: "cards",
            heading: "Elige un equipo",
            intro:
              "El comité se organiza en cinco equipos. Puedes empezar en uno y pasar a otro.",
            items: [
              {
                title: "Junta directiva",
                description:
                  "Decide hacia dónde va el comité y coordina al resto de equipos.",
              },
              {
                title: "Empresas",
                description:
                  "Busca empresas de Lleida y de fuera que acojan a un estudiante de otro país. Cada una que dice que sí es una plaza fuera para alguien de la UdL.",
              },
              {
                title: "Marketing",
                description:
                  "Lleva Instagram, LinkedIn y TikTok y da a conocer IAESTE en las escuelas de la UdL.",
              },
              {
                title: "IT",
                description:
                  "Mantiene la web, el formulario de inscripción y el resto de herramientas del comité.",
              },
              {
                title: "Eventos",
                description:
                  "Organiza las sesiones informativas, las actividades del comité y las salidas con los estudiantes que llegan a Lleida.",
              },
            ],
          },
          {
            blockType: "joinForm",
            heading: "Apúntate",
            intro: "Déjanos tus datos y alguien del comité te escribirá.",
          },
        ],
      },
    },
    en: {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          heading: "Internships abroad from Lleida",
          subheading:
            "We are the IAESTE local committee at the Universitat de Lleida. We find internships at Lleida companies for students from other countries and, in return, places abroad for UdL students.",
          primaryCta: joinLink("Join the committee"),
        },
        sections: [
          {
            blockType: "figures",
            stats: [
              { value: "2007", label: "the year the committee started" },
              { value: "5", label: "teams you can help in" },
              {
                value: "2025",
                label: "the year Lleida hosted the IAESTE Spain assembly",
              },
            ],
          },
          {
            blockType: "exchange",
            heading: "For every student who leaves, we host one from abroad",
            intro:
              "Every internship we find at a Lleida company for a student from abroad opens a place in another country for someone at the UdL. When they arrive, we help them with their visa, housing and paperwork.",
            linkLabel: "Meet the committee",
          },
          { blockType: "upcomingEvents" },
          { blockType: "experiences" },
          { blockType: "latestPosts" },
          {
            blockType: "ctaBand",
            heading: "Do you study at the UdL?",
            body: "Drop by office 3.06 at carrer de Jaume II, 71, on the Cappont campus, or write to us and we will tell you how it works.",
            button: lleidaEmail("Write to us"),
          },
        ],
      },
      about: {
        hero: {
          heading: "About us",
          subheading:
            "The IAESTE local committee at the Universitat de Lleida since 2007.",
        },
        sections: [
          {
            blockType: "imageText",
            heading: "A committee of UdL students",
            body: [
              "IAESTE LC Lleida is the IAESTE local committee at the Universitat de Lleida and part of IAESTE Spain. We are student volunteers at the UdL.",
              "The committee started in 2007 in the Student Council of the Higher Polytechnic School, which began contacting companies in the area to open the programme to every student at the university. Years earlier, the old Polytechnic University School had tried to join IAESTE, but that attempt found no students to run it.",
              "Today we look for Lleida companies that will host students from other countries. For every one who arrives, a UdL student can go abroad on an internship. We help new arrivals with their visa, housing and paperwork, and when we can we organise outings with other exchange students.",
              "The Universitat de Lleida, UdL Alumni, the Diputació de Lleida and Lleida City Council support us.",
              "You can find us in office 3.06 at carrer de Jaume II, 71, on the Cappont campus, at iaeste@udl.cat and on 973 70 33 64.",
            ],
          },
          lleidaCarousel.en,
          {
            blockType: "team",
            heading: "The team",
            intro: "The people running the committee this year.",
          },
          lleidaLogos.en,
          { blockType: "contact" },
          { blockType: "ctaBand" },
        ],
      },
      join: {
        hero: {
          heading: "Join the committee",
          subheading:
            "If you study at the Universitat de Lleida, you can be part of IAESTE Lleida. We open sign-ups at the start of the academic year and everyone picks the team they want to help in.",
        },
        sections: [
          {
            blockType: "cards",
            heading: "Pick a team",
            intro:
              "The committee works in five teams. You can start in one and move to another.",
            items: [
              {
                title: "Board",
                description:
                  "Sets the committee's direction and coordinates the other teams.",
              },
              {
                title: "Companies",
                description:
                  "Looks for companies in Lleida and beyond to host a student from another country. Every one that says yes is a place abroad for someone at the UdL.",
              },
              {
                title: "Marketing",
                description:
                  "Runs Instagram, LinkedIn and TikTok and makes IAESTE known in the UdL's schools.",
              },
              {
                title: "IT",
                description:
                  "Looks after the website, the sign-up form and the committee's other tools.",
              },
              {
                title: "Events",
                description:
                  "Organises the information sessions, the committee's activities and outings with the students who arrive in Lleida.",
              },
            ],
          },
          {
            blockType: "joinForm",
            heading: "Sign up",
            intro:
              "Leave your details and someone from the committee will write to you.",
          },
        ],
      },
    },
    ca: {
      home: {
        hero: {
          eyebrow: "Universitat de Lleida",
          heading: "Pràctiques a l'estranger des de Lleida",
          subheading:
            "Som el comitè local d'IAESTE a la Universitat de Lleida. Busquem pràctiques en empreses de Lleida per a estudiants d'altres països i, a canvi, places a fora per a estudiants de la UdL.",
          primaryCta: joinLink("Uneix-te al comitè"),
        },
        sections: [
          {
            blockType: "figures",
            stats: [
              { value: "2007", label: "any en què va néixer el comitè" },
              { value: "5", label: "equips on pots ajudar" },
              {
                value: "2025",
                label:
                  "any en què Lleida va acollir l'assemblea d'IAESTE Espanya",
              },
            ],
          },
          {
            blockType: "exchange",
            heading: "Per cada estudiant que marxa, n'acollim un de fora",
            intro:
              "Cada pràctica que aconseguim en una empresa de Lleida per a un estudiant estranger obre una plaça en un altre país per a algú de la UdL. Quan arriba, l'ajudem amb el visat, l'allotjament i els tràmits.",
            linkLabel: "Coneix el comitè",
          },
          { blockType: "upcomingEvents" },
          { blockType: "experiences" },
          { blockType: "latestPosts" },
          {
            blockType: "ctaBand",
            heading: "Estudies a la UdL?",
            body: "Passa pel despatx 3.06 del carrer de Jaume II, 71, al campus de Cappont, o escriu-nos i t'expliquem com funciona.",
            button: lleidaEmail("Escriu-nos"),
          },
        ],
      },
      about: {
        hero: {
          heading: "Qui som",
          subheading:
            "El comitè local d'IAESTE a la Universitat de Lleida des del 2007.",
        },
        sections: [
          {
            blockType: "imageText",
            heading: "Un comitè d'estudiants de la UdL",
            body: [
              "IAESTE LC Lleida és el comitè local d'IAESTE a la Universitat de Lleida i forma part d'IAESTE Espanya. El formem estudiants voluntaris de la UdL.",
              "El comitè va néixer el 2007 al Consell d'Estudiants de l'Escola Politècnica Superior, que va començar a contactar amb empreses de la zona per obrir el programa a tots els estudiants de la universitat. Anys abans, l'antiga Escola Universitària Politècnica ja havia intentat entrar a IAESTE, però aquell intent no va trobar estudiants que el tiressin endavant.",
              "Avui busquem empreses de Lleida que acullin estudiants d'altres països. Per cada un que arriba, un estudiant de la UdL pot marxar de pràctiques a fora. A qui arriba l'ajudem amb el visat, l'allotjament i els papers, i quan podem organitzem sortides amb altres estudiants d'intercanvi.",
              "Ens donen suport la Universitat de Lleida, Alumni UdL, la Diputació de Lleida i l'Ajuntament de Lleida.",
              "Ens trobaràs al despatx 3.06 del carrer de Jaume II, 71, al campus de Cappont, a iaeste@udl.cat i al 973 70 33 64.",
            ],
          },
          lleidaCarousel.ca,
          {
            blockType: "team",
            heading: "L'equip",
            intro: "Les persones que porten el comitè aquest curs.",
          },
          lleidaLogos.ca,
          { blockType: "contact" },
          { blockType: "ctaBand" },
        ],
      },
      join: {
        hero: {
          heading: "Uneix-te al comitè",
          subheading:
            "Si estudies a la Universitat de Lleida, pots formar part d'IAESTE Lleida. A l'inici de curs obrim inscripcions i cadascú tria l'equip on vol donar un cop de mà.",
        },
        sections: [
          {
            blockType: "cards",
            heading: "Tria un equip",
            intro:
              "El comitè s'organitza en cinc equips. Pots començar en un i passar a un altre.",
            items: [
              {
                title: "Junta directiva",
                description:
                  "Decideix cap on va el comitè i coordina la resta d'equips.",
              },
              {
                title: "Empreses",
                description:
                  "Busca empreses de Lleida i de fora que acullin un estudiant d'un altre país. Cadascuna que diu que sí és una plaça a fora per a algú de la UdL.",
              },
              {
                title: "Màrqueting",
                description:
                  "Porta Instagram, LinkedIn i TikTok i dona a conèixer IAESTE a les escoles de la UdL.",
              },
              {
                title: "IT",
                description:
                  "Manté la web, el formulari d'inscripció i la resta d'eines del comitè.",
              },
              {
                title: "Esdeveniments",
                description:
                  "Organitza les sessions informatives, les activitats del comitè i les sortides amb els estudiants que arriben a Lleida.",
              },
            ],
          },
          {
            blockType: "joinForm",
            heading: "Apunta't",
            intro: "Deixa'ns les teves dades i algú del comitè t'escriurà.",
          },
        ],
      },
    },
  },
];
