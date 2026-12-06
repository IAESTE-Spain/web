/**
 * Starting copy for the CoCon page in Spanish, English and Catalan.
 * Its banner photo lives in `images.ts` (`heroCoCon`) and `page-slots.ts`.
 */

export const coconEs = {
  hero: {
    eyebrow: "Página en desarrollo",
    heading: "CoCon",
    subheading:
      "El encuentro para compartir ideas, aprender y conectar con la comunidad de IAESTE.",
  },
  notice:
    "Esta es una maqueta de la próxima edición. La información final se publicará próximamente.",
  information: {
    heading: "Información general",
    intro: "Todo lo necesario para preparar la asistencia.",
    items: [
      { title: "Fecha y sede", description: "Valencia, 2027." },
      {
        title: "Llegada y transporte",
        description:
          "Aquí se publicarán los puntos de encuentro, traslados y recomendaciones de viaje.",
      },
      {
        title: "Alojamiento y comidas",
        description:
          "La información incluida en la cuota y las necesidades de alojamiento aparecerán aquí.",
      },
    ],
  },
  programme: {
    heading: "Programa",
    intro: "Una vista previa de los momentos que formarán el encuentro.",
    items: [
      {
        title: "Antes de CoCon",
        description:
          "Actividades de bienvenida y propuestas para quienes lleguen antes.",
      },
      {
        title: "Durante el encuentro",
        description:
          "Sesiones, espacios de trabajo y momentos para conocer a participantes de toda la red.",
      },
      {
        title: "Después de CoCon",
        description:
          "Información para cerrar el encuentro y aprovechar la estancia.",
      },
    ],
  },
  workshops: {
    heading: "Talleres",
    intro: "Las sesiones prácticas se anunciarán con antelación.",
    items: [
      {
        title: "Plan de talleres",
        description:
          "El programa detallará los talleres disponibles y sus horarios.",
      },
      {
        title: "Elección de sesión",
        description:
          "Las indicaciones para elegir o reservar talleres se añadirán cuando el programa esté cerrado.",
      },
      {
        title: "Aprendizaje compartido",
        description:
          "Un espacio para intercambiar experiencias y herramientas entre comités.",
      },
    ],
  },
  team: {
    heading: "Equipo CoCon",
    intro:
      "Las personas organizadoras y los canales de contacto aparecerán aquí.",
    items: [
      { title: "Coordinación", description: "Pendiente de confirmar." },
      {
        title: "Logística y programa",
        description: "Pendiente de confirmar.",
      },
      {
        title: "Contacto",
        description: "El correo de contacto se publicará con la convocatoria.",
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
          "Se designará una persona de contacto confidencial para situaciones incómodas o inseguras.",
      },
      {
        title: "Código de conducta",
        description:
          "Las normas de convivencia y participación se publicarán antes del evento.",
      },
      {
        title: "Cancelación y responsabilidad",
        description:
          "Las condiciones aplicables se comunicarán junto con la inscripción.",
      },
    ],
  },
  sponsors: {
    heading: "Patrocinadores y colaboradores",
    intro: "Reconoceremos aquí a quienes hagan posible la próxima edición.",
    items: [
      { title: "Patrocinio", description: "Pendiente de confirmar." },
      { title: "Colaboraciones", description: "Pendiente de confirmar." },
      {
        title: "Cómo colaborar",
        description:
          "Las opciones de colaboración se publicarán cuando estén definidas.",
      },
    ],
  },
  seo: {
    title: "CoCon",
    description:
      "Página en desarrollo para la próxima edición de CoCon, el encuentro de la comunidad de IAESTE España.",
  },
};

export type CoConCopy = typeof coconEs;

export const coconEn = {
  hero: {
    eyebrow: "Page in development",
    heading: "CoCon",
    subheading:
      "The gathering to share ideas, learn and connect with the IAESTE community.",
  },
  notice:
    "This is a mock-up for the next edition. The final information will be published soon.",
  information: {
    heading: "General information",
    intro: "Everything needed to prepare for attending.",
    items: [
      { title: "Dates and venue", description: "Valencia, 2027." },
      {
        title: "Arrival and transport",
        description:
          "Meeting points, transfers and travel guidance will be published here.",
      },
      {
        title: "Accommodation and meals",
        description:
          "What the fee includes and accommodation details will appear here.",
      },
    ],
  },
  programme: {
    heading: "Programme",
    intro: "A preview of the moments that will make up the gathering.",
    items: [
      {
        title: "Before CoCon",
        description: "Welcome activities and suggestions for early arrivals.",
      },
      {
        title: "During the gathering",
        description:
          "Sessions, working spaces and time to meet participants from across the network.",
      },
      {
        title: "After CoCon",
        description:
          "Information for wrapping up the gathering and making the most of the stay.",
      },
    ],
  },
  workshops: {
    heading: "Workshops",
    intro: "Practical sessions will be announced in advance.",
    items: [
      {
        title: "Workshop plan",
        description:
          "The programme will list available workshops and their times.",
      },
      {
        title: "Choosing a session",
        description:
          "Instructions for choosing or booking workshops will be added when the programme is final.",
      },
      {
        title: "Shared learning",
        description:
          "A space to exchange experience and tools between committees.",
      },
    ],
  },
  team: {
    heading: "CoCon team",
    intro: "The organisers and contact channels will appear here.",
    items: [
      { title: "Coordination", description: "To be confirmed." },
      {
        title: "Logistics and programme",
        description: "To be confirmed.",
      },
      {
        title: "Contact",
        description: "The contact email will be published with the call.",
      },
    ],
  },
  policies: {
    heading: "Wellbeing and policies",
    intro: "A safe, respectful and inclusive gathering for everyone.",
    items: [
      {
        title: "Trust person",
        description:
          "A confidential contact person will be appointed for uncomfortable or unsafe situations.",
      },
      {
        title: "Code of conduct",
        description:
          "Participation and coexistence rules will be published before the event.",
      },
      {
        title: "Cancellation and liability",
        description: "Applicable conditions will be shared with registration.",
      },
    ],
  },
  sponsors: {
    heading: "Sponsors and partners",
    intro:
      "The people and organisations making the next edition possible will be recognised here.",
    items: [
      { title: "Sponsorship", description: "To be confirmed." },
      { title: "Partners", description: "To be confirmed." },
      {
        title: "How to collaborate",
        description: "Collaboration options will be published when defined.",
      },
    ],
  },
  seo: {
    title: "CoCon",
    description:
      "Page in development for the next CoCon edition, the IAESTE Spain community gathering.",
  },
} satisfies CoConCopy;

export const coconCa = {
  hero: {
    eyebrow: "Pàgina en desenvolupament",
    heading: "CoCon",
    subheading:
      "La trobada per compartir idees, aprendre i connectar amb la comunitat d'IAESTE.",
  },
  notice:
    "Aquesta és una maqueta de la pròxima edició. La informació final es publicarà pròximament.",
  information: {
    heading: "Informació general",
    intro: "Tot el necessari per preparar l'assistència.",
    items: [
      { title: "Data i seu", description: "València, 2027." },
      {
        title: "Arribada i transport",
        description:
          "Aquí es publicaran els punts de trobada, trasllats i recomanacions de viatge.",
      },
      {
        title: "Allotjament i àpats",
        description:
          "La informació inclosa en la quota i les necessitats d'allotjament apareixeran aquí.",
      },
    ],
  },
  programme: {
    heading: "Programa",
    intro: "Una vista prèvia dels moments que formaran la trobada.",
    items: [
      {
        title: "Abans de CoCon",
        description:
          "Activitats de benvinguda i propostes per a qui arribi abans.",
      },
      {
        title: "Durant la trobada",
        description:
          "Sessions, espais de treball i moments per conèixer participants de tota la xarxa.",
      },
      {
        title: "Després de CoCon",
        description: "Informació per tancar la trobada i aprofitar l'estada.",
      },
    ],
  },
  workshops: {
    heading: "Tallers",
    intro: "Les sessions pràctiques s'anunciaran amb antelació.",
    items: [
      {
        title: "Pla de tallers",
        description:
          "El programa detallarà els tallers disponibles i els seus horaris.",
      },
      {
        title: "Elecció de sessió",
        description:
          "Les indicacions per triar o reservar tallers s'afegiran quan el programa estigui tancat.",
      },
      {
        title: "Aprenentatge compartit",
        description:
          "Un espai per intercanviar experiències i eines entre comitès.",
      },
    ],
  },
  team: {
    heading: "Equip CoCon",
    intro:
      "Les persones organitzadores i els canals de contacte apareixeran aquí.",
    items: [
      { title: "Coordinació", description: "Pendent de confirmar." },
      {
        title: "Logística i programa",
        description: "Pendent de confirmar.",
      },
      {
        title: "Contacte",
        description: "El correu de contacte es publicarà amb la convocatòria.",
      },
    ],
  },
  policies: {
    heading: "Benestar i normes",
    intro: "Una trobada segura, respectuosa i inclusiva per a tothom.",
    items: [
      {
        title: "Persona de confiança",
        description:
          "Es designarà una persona de contacte confidencial per a situacions incòmodes o insegures.",
      },
      {
        title: "Codi de conducta",
        description:
          "Les normes de convivència i participació es publicaran abans de l'esdeveniment.",
      },
      {
        title: "Cancel·lació i responsabilitat",
        description:
          "Les condicions aplicables es comunicaran amb la inscripció.",
      },
    ],
  },
  sponsors: {
    heading: "Patrocinadors i col·laboradors",
    intro: "Hi reconeixerem qui faci possible la pròxima edició.",
    items: [
      { title: "Patrocini", description: "Pendent de confirmar." },
      { title: "Col·laboracions", description: "Pendent de confirmar." },
      {
        title: "Com col·laborar",
        description:
          "Les opcions de col·laboració es publicaran quan estiguin definides.",
      },
    ],
  },
  seo: {
    title: "CoCon",
    description:
      "Pàgina en desenvolupament per a la pròxima edició de CoCon, la trobada de la comunitat d'IAESTE Espanya.",
  },
} satisfies CoConCopy;
