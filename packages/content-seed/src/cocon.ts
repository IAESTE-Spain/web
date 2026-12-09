/**
 * Starting copy for the CoCon page in Spanish (`cocon-en.ts` and `cocon-ca.ts`
 * hold the English and Catalan translations). Its banner photo lives in
 * `images.ts` (`heroCoCon`) and `page-slots.ts`.
 */

import { coconPoliciesEs } from "./cocon-policies";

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
  information: {
    heading: "Información general",
    intro: "Fechas, alojamientos, espacios y actividades del encuentro.",
    items: [
      {
        title: "Fecha y sede",
        description:
          "Valencia, del 22 al 25 de abril de 2027 (22 llegada, 25 salida).",
      },
      {
        title: "Alojamientos",
        description:
          "- Urban Youth Hostel ([Ver mapa](https://maps.app.goo.gl/zs6GQ59hefJrtnzT8)). Aeropuerto: metro L5. Universidad: metro L6 o bus 99.\n- Purple Nest ([Ver mapa](https://maps.app.goo.gl/HNyWhus8jDexJ5tY6)). Aeropuerto: metro L3 o L5. Universidad: bus 71.",
      },
      {
        title: "Espacios",
        description:
          "- Talleres: Casa del Alumno, Universitat Politècnica de València ([Ver mapa](https://maps.app.goo.gl/a2aXYo71arVvTHSs7)). Los talleres empiezan a las 9:30 h.\n- Cenas: Falla Luis Lamarca Velázquez ([Ver mapa](https://maps.app.goo.gl/u4NMsifp6c5BSP8q8)).",
      },
      {
        title: "Actividades pre y post CoCon",
        description:
          "- Tour pre-actividad: punto de encuentro en la parada de metro Colón ([Ver mapa](https://maps.app.goo.gl/oMZ5QGRmPBRfnKHP9)).\n- Tour post-actividad: Museo de las Ciencias Príncipe Felipe, Ciudad de las Artes y las Ciencias ([Ver mapa](https://maps.app.goo.gl/NNk8r6qp3TYeyawg9)).",
      },
    ],
  },
  arrival: {
    heading: "Llegada y transporte",
    intro: "Puntos de encuentro, traslados y recomendaciones de viaje.",
    items: [
      {
        title: "Cómo llegar",
        description:
          "- Opción 1: volar a Valencia (VLC), el aeropuerto más cercano. Desde ahí, metro directo al alojamiento: L5 para Urban Youth Hostel o L3/L5 para Purple Nest (unos 25–35 min, 4,80 €).\n- Opción 2: volar a Madrid-Barajas (MAD) si buscas una combinación más barata de vuelo y tren o no tienes otra opción. Desde la T4 (autobús gratuito desde T1, T2 o T3), coge la línea C1 de Cercanías hasta Madrid-Chamartín (12 min) y allí el AVE hasta Valencia-Joaquín Sorolla (2 h, 30€). Puedes comprar los billetes de tren en [Renfe](https://www.renfe.com/es/es). Tiempo total estimado: 3–4 h desde el aterrizaje. Deja margen por posibles retrasos y compra los billetes con antelación.\n- Opción 3: volar a Alicante (ALC). Coge el autobús C6 hasta la estación de Alicante-Terminal y desde allí un tren de [Renfe](https://www.renfe.com/es/es) a Valencia Estació del Nord o Joaquín Sorolla. Duración estimada: 2 h 30 min – 3 h, 30€. Deja margen por posibles retrasos y compra los billetes con antelación.",
      },
      {
        title: "Puntos de encuentro",
        description:
          "Jueves de 15:00 a 19:00: check-in en tu alojamiento y punto de encuentro en la parada de metro Colón para el tour preconferencia.",
      },
      {
        title: "Transporte local",
        description:
          "Para ir a la UPV: metro L6 o bus 99 desde Urban Youth Hostel, y bus 71 desde Purple Nest.\n\nEl bono SUMA 10 cuesta 6,50 € (tarjeta incluida), permite 10 viajes en autobús, metro y tranvía por Valencia con transbordos incluidos, se compra en las máquinas de las estaciones de metro y sale mucho más barato que comprar billetes individuales (0,54 € por viaje frente a 1,50–2 €).",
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
          { time: "09:30 - 12:30", title: "Talleres" },
          { time: "12:30 - 13:30", title: "Comida" },
          { time: "13:30 - 14:00", title: "Foto grupal" },
          { time: "14:00 - 17:00", title: "Talleres" },
          { time: "17:00 - 19:30", title: "Tiempo libre" },
          { time: "19:30", title: "Cena y noche nacional" },
        ],
      },
      {
        day: "Sábado",
        slots: [
          { time: "08:00 - 09:00", title: "Desayuno" },
          { time: "09:00 - 09:30", title: "Traslado a la universidad" },
          { time: "09:30 - 12:30", title: "Talleres" },
          { time: "12:30 - 14:00", title: "Comida" },
          { time: "14:00 - 17:00", title: "Talleres" },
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
    items: [
      {
        title: "250 €",
        description:
          "Qué incluye la cuota (transporte adicional, seguro, visado o noches extra corren por tu cuenta):\n- 3 noches de alojamiento + 3 desayunos.\n- 3 comidas, cenas de jueves y viernes y comida de descansos.\n- Alquiler de los espacios.\n- Welcome pack.\n\n[Inscríbete en la CoCon](https://forms.gle/ds33rB5YNo2cU3tG8).",
      },
    ],
  },
  team: {
    heading: "Equipo CoCon",
    intro: "Las personas organizadoras y los canales de contacto.",
    items: [
      {
        title: "Antes y durante el evento",
        description:
          "- Coordinadora de Eventos de España y Valencia · Lucía Wenhua Torres (+34 635 95 28 10 · events.iaeste@gmail.com)\n- Presidente del LC de Valencia · Vicente Galdón (+34 601 21 83 81 · vtegaldongonzalez@gmail.com)\n- Tesorero del LC de Valencia · Ángel Moreno Arcas (+34 634 50 66 75 · iaestevalencia@gmail.com)\n- Representante de España en CoReMa · Alba Casorrán (+34 658 583 932 · albacasorran.iaeste@gmail.com)\n- Coordinadora de Eventos de Connect Region y Vicecoordinadora Regional · Vaëa Tesan (+33 6 62 80 26 49 · iaestecore@gmail.com)",
      },
    ],
  },
  policies: {
    heading: "Bienestar y normas",
    intro:
      "Un encuentro seguro, respetuoso e inclusivo para todas las personas.",
    items: [
      {
        title: "Persona de confianza",
        description:
          "- Laura Crespo Reche · Coordinadora de Marketing de España y Valencia\n  +34 644 81 77 13 · laura.crespo136@gmail.com\n\nLa persona de confianza es un punto de contacto para quien sienta que está o puede haber estado en una situación insegura, incómoda o no deseada, o para quien haya presenciado una situación así. Mantendrá la información confidencial y tomará las medidas oportunas, siempre con tu consentimiento. Puedes contactar por correo electrónico, llamada telefónica o mensaje de WhatsApp.",
      },
      ...coconPoliciesEs,
    ],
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
