/**
 * Starting copy for the CoCon page in Spanish (`cocon-en.ts` and `cocon-ca.ts`
 * hold the English and Catalan translations). Its banner photo lives in
 * `images.ts` (`heroCoCon`) and `page-slots.ts`.
 */

import { coconPoliciesEs } from "./cocon-policies";
import { coconMembers } from "./cocon-team";

export const coconEs = {
  hero: {
    heading: "CoCon 2027",
    subheading:
      "El encuentro para compartir ideas, aprender y conectar con la comunidad de IAESTE.",
    primaryCta: {
      label: "Inscríbete aquí",
      type: "external" as const,
      url: "https://forms.gle/ds33rB5YNo2cU3tG8",
    },
  },
  dateline: "22–25 de abril de 2027 · València",
  information: {
    heading: "Dónde está todo",
    intro:
      "Dónde dormirás, harás los talleres, cenarás y quedarás para los tours.",
    places: [
      {
        name: "Urban Youth Hostel",
        kind: "stay",
        mapUrl: "https://maps.app.goo.gl/zs6GQ59hefJrtnzT8",
        routes: [
          { to: "Aeropuerto", lines: "Metro L5" },
          { to: "Universidad", lines: "Metro L6 · Bus 99" },
        ],
      },
      {
        name: "Purple Nest",
        kind: "stay",
        mapUrl: "https://maps.app.goo.gl/HNyWhus8jDexJ5tY6",
        routes: [
          { to: "Aeropuerto", lines: "Metro L3 · L5" },
          { to: "Universidad", lines: "Bus 71" },
        ],
      },
      {
        name: "Casa del Alumno, Universitat Politècnica de València",
        kind: "workshops",
        detail: "Los talleres empiezan a las 9:30 h.",
        mapUrl: "https://maps.app.goo.gl/a2aXYo71arVvTHSs7",
      },
      {
        name: "Falla Luis Lamarca Velázquez",
        kind: "dinners",
        detail: "Las cenas del jueves y el viernes.",
        mapUrl: "https://maps.app.goo.gl/u4NMsifp6c5BSP8q8",
      },
      {
        name: "Parada de metro Colón",
        kind: "tour",
        detail: "Punto de encuentro del tour preconferencia, el jueves.",
        mapUrl: "https://maps.app.goo.gl/oMZ5QGRmPBRfnKHP9",
      },
      {
        name: "Museo de las Ciencias Príncipe Felipe",
        kind: "tour",
        detail:
          "Tour postconferencia en la Ciudad de las Artes y las Ciencias, el domingo.",
        mapUrl: "https://maps.app.goo.gl/NNk8r6qp3TYeyawg9",
      },
    ],
  },
  arrival: {
    heading: "Llegada y transporte",
    intro: "Cómo llegar a València y moverte por la ciudad.",
    journeys: [
      {
        code: "VLC",
        name: "Aeropuerto de Valencia",
        note: "El aeropuerto más cercano.",
        duration: "25–35 min",
        price: "4,80 €",
        steps:
          "Metro directo al alojamiento: L5 para Urban Youth Hostel, L3 o L5 para Purple Nest.",
      },
      {
        code: "MAD",
        name: "Madrid-Barajas",
        note: "Si buscas una combinación más barata de vuelo y tren o no tienes otra opción.",
        duration: "3–4 h",
        price: "30 €",
        steps:
          "Desde la T4 (autobús gratuito desde T1, T2 o T3), coge la línea C1 de Cercanías hasta Madrid-Chamartín (12 min).\nAllí, el AVE hasta Valencia-Joaquín Sorolla (2 h). Compra los billetes con antelación en [Renfe](https://www.renfe.com/es/es) y deja margen por posibles retrasos.",
      },
      {
        code: "ALC",
        name: "Alicante",
        duration: "2 h 30 min – 3 h",
        price: "30 €",
        steps:
          "Coge el autobús C6 hasta la estación de Alicante-Terminal.\nDesde allí, un tren de [Renfe](https://www.renfe.com/es/es) a Valencia Estació del Nord o Joaquín Sorolla. Compra los billetes con antelación y deja margen por posibles retrasos.",
      },
    ],
    items: [
      {
        title: "Transporte local",
        description:
          "Bono SUMA 10: 10 viajes en metro, autobús y tranvía por 6,50 €, con transbordos y la tarjeta incluidos. Se compra en las máquinas del metro; un billete suelto cuesta 1,50–2 €.",
      },
    ],
  },
  programme: {
    heading: "Programa",
    intro: "Ya te lo conoces si has venido otros años ;)",
    days: [
      {
        day: "Jueves",
        slots: [
          { time: "15:00 - 19:00", title: "Check-in y tour preconferencia" },
          { time: "19:00 - 21:00", title: "Tiempo libre" },
          {
            time: "21:00",
            title: "Presentaciones de países y dinámicas para conocerse",
          },
        ],
      },
      {
        day: "Viernes",
        slots: [
          { time: "08:00 - 09:00", title: "Desayuno" },
          { time: "09:00 - 09:30", title: "Traslado a la universidad" },
          {
            time: "09:30 - 12:30",
            title: "Talleres\n(descripción próximamente)",
          },
          { time: "12:30 - 13:30", title: "Comida" },
          { time: "13:30 - 14:00", title: "Foto grupal" },
          {
            time: "14:00 - 17:00",
            title: "Talleres\n(descripción próximamente)",
          },
          { time: "17:00 - 19:30", title: "Tiempo libre" },
          { time: "19:30", title: "Cena y noche nacional" },
        ],
      },
      {
        day: "Sábado",
        slots: [
          { time: "08:00 - 09:00", title: "Desayuno" },
          { time: "09:00 - 09:30", title: "Traslado a la universidad" },
          {
            time: "09:30 - 12:30",
            title: "Talleres\n(descripción próximamente)",
          },
          { time: "12:30 - 14:00", title: "Comida" },
          {
            time: "14:00 - 17:00",
            title: "Talleres\n(descripción próximamente)",
          },
          { time: "17:00 - 19:30", title: "Tiempo libre" },
          { time: "19:30", title: "Cena y noche internacional" },
        ],
      },
      {
        day: "Domingo",
        slots: [
          { time: "08:00 - 09:30", title: "Desayuno" },
          { time: "09:30 - 11:00", title: "Check-out" },
          { time: "11:00 - 13:30", title: "Tour postconferencia" },
        ],
      },
    ],
  },
  workshops: {
    heading: "Talleres",
    intro:
      "Sesiones prácticas para aprender, compartir ideas y llevarte herramientas reales para tu comité.",
    sessions: [
      { label: "Viernes por la mañana", time: "09:30–12:30", workshops: [] },
      { label: "Viernes por la tarde", time: "14:00–17:00", workshops: [] },
      { label: "Sábado por la mañana", time: "09:30–12:30", workshops: [] },
      { label: "Sábado por la tarde", time: "14:00–17:00", workshops: [] },
    ],
    items: [
      {
        title: "Qué puedes esperar",
        description:
          "Estamos preparando el programa definitivo, pero habrá espacio para temas como liderazgo, gestión de comités, el arte de delegar, estrategia de intercambio, mejora del jobraising o cómo dar el salto a workshop leader, entre muchos otros.",
      },
    ],
  },
  fees: {
    heading: "Cuota",
    intro: "Cuota de inscripción para participantes.",
    amount: "250 €",
    included:
      "3 noches de alojamiento y 3 desayunos\n3 comidas, cenas de jueves y viernes y comida de los descansos\nAlquiler de los espacios\nWelcome pack",
    excluded: "Transporte adicional\nSeguro\nVisado\nNoches extra",
  },
  team: {
    heading: "Equipo CoCon",
    intro: "Las personas organizadoras y los canales de contacto.",
    members: coconMembers("es"),
  },
  policies: {
    heading: "Bienestar y normas",
    intro:
      "Un encuentro seguro, respetuoso e inclusivo para todas las personas.",
    contact: {
      title: "Persona de confianza",
      description:
        "La persona de confianza es un punto de contacto para quien sienta que está o puede haber estado en una situación insegura, incómoda o no deseada, o para quien haya presenciado una situación así. Mantendrá la información confidencial y tomará las medidas oportunas, siempre con tu consentimiento. Puedes contactar por correo electrónico, llamada telefónica o mensaje de WhatsApp.",
      name: "Laura Crespo Reche",
      role: "Coordinadora de Marketing de España y Valencia",
      phone: "+34 644 81 77 13",
      email: "laura.crespo136@gmail.com",
    },
    items: coconPoliciesEs,
  },
  seo: {
    title: "CoCon",
    description:
      "Información general, programa, talleres, alojamiento y cuotas de la próxima edición de CoCon, el encuentro de la comunidad de IAESTE España.",
  },
};

export type CoConCopy = typeof coconEs;

export { coconEn } from "./cocon-en";
export { coconCa } from "./cocon-ca";
