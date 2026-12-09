import type { CoConCopy } from "./cocon";
import { coconPoliciesCa } from "./cocon-policies";

export const coconCa = {
  hero: {
    heading: "CoCon 2027",
    subheading:
      "La trobada per compartir idees, aprendre i connectar amb la comunitat d'IAESTE.",
    primaryCta: {
      label: "Inscriu-t'hi aquí",
      type: "external" as const,
      url: "https://forms.gle/ds33rB5YNo2cU3tG8",
    },
  },
  information: {
    heading: "Informació general",
    intro: "Dates, allotjaments, espais i activitats de la trobada.",
    items: [
      {
        title: "Data i seu",
        description:
          "València, del 22 al 25 d'abril de 2027 (22 arribada, 25 sortida).",
      },
      {
        title: "Allotjaments",
        description:
          "- Urban Youth Hostel ([Veure mapa](https://maps.app.goo.gl/zs6GQ59hefJrtnzT8)). Aeroport: metro L5. Universitat: metro L6 o bus 99.\n- Purple Nest ([Veure mapa](https://maps.app.goo.gl/HNyWhus8jDexJ5tY6)). Aeroport: metro L3 o L5. Universitat: bus 71.",
      },
      {
        title: "Espais",
        description:
          "- Tallers: Casa de l'Alumne, Universitat Politècnica de València ([Veure mapa](https://maps.app.goo.gl/a2aXYo71arVvTHSs7)). Els tallers comencen a les 9:30 h.\n- Sopars: Falla Luis Lamarca Velázquez ([Veure mapa](https://maps.app.goo.gl/u4NMsifp6c5BSP8q8)).",
      },
      {
        title: "Activitats pre i post CoCon",
        description:
          "- Tour pre-activitat: punt de trobada a la parada de metro Colón ([Veure mapa](https://maps.app.goo.gl/oMZ5QGRmPBRfnKHP9)).\n- Tour post-activitat: Museu de les Ciències Príncipe Felipe, Ciutat de les Arts i les Ciències ([Veure mapa](https://maps.app.goo.gl/NNk8r6qp3TYeyawg9)).",
      },
    ],
  },
  arrival: {
    heading: "Arribada i transport",
    intro: "Punts de trobada, trasllats i recomanacions de viatge.",
    items: [
      {
        title: "Com arribar-hi",
        description:
          "- Opció 1: volar a València (VLC), l'aeroport més proper. Des d'allà, metro directe a l'allotjament: L5 per a Urban Youth Hostel o L3/L5 per a Purple Nest (uns 25–35 min, 4,80 €).\n- Opció 2: volar a Madrid-Barajas (MAD) si busques una combinació més econòmica de vol i tren o no tens cap altra opció. Des de la T4 (autobús gratuït des de T1, T2 o T3), agafa la línia C1 de Rodalies (Cercanías) fins a Madrid-Chamartín (12 min) i allà l'AVE fins a València-Joaquín Sorolla (2 h, 30 €). Pots comprar els bitllets de tren a [Renfe](https://www.renfe.com/es/ca). Temps total estimat: 3–4 h des de l'aterratge. Deixa marge per possibles retards i compra els bitllets amb antelació.\n- Opció 3: volar a Alacant (ALC). Agafa l'autobús C6 fins a l'estació d'Alacant-Terminal i des d'allà un tren de [Renfe](https://www.renfe.com/es/ca) a València Estació del Nord o Joaquín Sorolla. Durada estimada: 2 h 30 min – 3 h, 30 €. Deixa marge per possibles retards i compra els bitllets amb antelació.",
      },
      {
        title: "Punts de trobada",
        description:
          "Dijous de 15:00 a 19:00: check-in al teu allotjament i punt de trobada a la parada de metro Colón per al tour preconferència.",
      },
      {
        title: "Transport local",
        description:
          "Per anar a la UPV: metro L6 o bus 99 des d'Urban Youth Hostel, i bus 71 des de Purple Nest.\n\nL'abonament SUMA 10 costa 6,50 € (targeta inclosa), permet fer 10 viatges en autobús, metro i tramvia per València amb transbordaments inclosos, es compra a les màquines de les estacions de metro i surt molt més barat que comprar bitllets individuals (0,54 € per viatge enfront d'1,50–2 €).",
      },
    ],
  },
  programme: {
    heading: "Programa",
    intro: "Ja te'l saps si has vingut altres anys ;)",
    days: [
      {
        day: "Dijous",
        slots: [
          { time: "15:00 - 19:00", title: "Check-in i tour preconferència" },
          { time: "19:00 - 21:00", title: "Temps lliure" },
          {
            time: "21:00",
            title: "Presentacions de països i dinàmiques per conèixer-se",
          },
        ],
      },
      {
        day: "Divendres",
        slots: [
          { time: "08:00 - 09:00", title: "Esmorzar" },
          { time: "09:00 - 09:30", title: "Trasllat a la universitat" },
          { time: "09:30 - 12:30", title: "Tallers" },
          { time: "12:30 - 13:30", title: "Dinar" },
          { time: "13:30 - 14:00", title: "Foto de grup" },
          { time: "14:00 - 17:00", title: "Tallers" },
          { time: "17:00 - 19:30", title: "Temps lliure" },
          { time: "19:30", title: "Sopar i nit nacional" },
        ],
      },
      {
        day: "Dissabte",
        slots: [
          { time: "08:00 - 09:00", title: "Esmorzar" },
          { time: "09:00 - 09:30", title: "Trasllat a la universitat" },
          { time: "09:30 - 12:30", title: "Tallers" },
          { time: "12:30 - 14:00", title: "Dinar" },
          { time: "14:00 - 17:00", title: "Tallers" },
          { time: "17:00 - 19:30", title: "Temps lliure" },
          { time: "19:30", title: "Sopar i nit internacional" },
        ],
      },
      {
        day: "Diumenge",
        slots: [
          { time: "08:00 - 09:30", title: "Esmorzar" },
          { time: "09:30 - 11:00", title: "Check-out" },
          { time: "11:00 - 13:30", title: "Tour postconferència" },
        ],
      },
    ],
  },
  workshops: {
    heading: "Tallers",
    intro:
      "Sessions pràctiques per aprendre, compartir idees i emportar-te eines reals per al teu comitè.",
    items: [
      {
        title: "Què hi pots esperar",
        description:
          "Estem preparant el programa definitiu, però hi haurà espai per a temes com lideratge, gestió de comitès, l'art de delegar, estratègia d'intercanvi, millora del jobraising o com fer el salt a workshop leader, entre molts altres.",
      },
    ],
  },
  fees: {
    heading: "Quota",
    intro: "Quota d'inscripció per a participants.",
    items: [
      {
        title: "250 €",
        description:
          "Què inclou la quota (transport addicional, assegurança, visat o nits extra van pel teu compte):\n- 3 nits d'allotjament + 3 esmorzars.\n- 3 dinars, sopars de dijous i divendres i menjar dels descansos.\n- Lloguer dels espais.\n- Welcome pack.\n\n[Inscriu-te a la CoCon](https://forms.gle/ds33rB5YNo2cU3tG8).",
      },
    ],
  },
  team: {
    heading: "Equip CoCon",
    intro: "Les persones organitzadores i els canals de contacte.",
    items: [
      {
        title: "Abans i durant l'esdeveniment",
        description:
          "- Coordinadora d'Esdeveniments d'Espanya i València · Lucía Wenhua Torres (+34 635 95 28 10 · events.iaeste@gmail.com)\n- President del LC de València · Vicente Galdón (+34 601 21 83 81 · vtegaldongonzalez@gmail.com)\n- Tresorer del LC de València · Ángel Moreno Arcas (+34 634 50 66 75 · iaestevalencia@gmail.com)\n- Representant espanyola a CoReMa · Alba Casorrán (+34 658 583 932 · albacasorran.iaeste@gmail.com)\n- Coordinadora d'Esdeveniments de Connect Region i Vicecoordinadora Regional · Vaëa Tesan (+33 6 62 80 26 49 · iaestecore@gmail.com)",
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
          "- Laura Crespo Reche · Coordinadora de Màrqueting d'Espanya i València\n  +34 644 81 77 13 · laura.crespo136@gmail.com\n\nLa persona de confiança és un punt de contacte per a qui senti que es troba o pot haver-se trobat en una situació insegura, incòmoda o no desitjada, o per a qui n'hagi presenciat una. Mantindrà la informació confidencial i prendrà les mesures adequades, sempre amb el teu consentiment. Pots contactar-hi per correu electrònic, trucada telefònica o missatge de WhatsApp.",
      },
      ...coconPoliciesCa,
    ],
  },
  seo: {
    title: "CoCon",
    description:
      "Informació general, programa, tallers, allotjament i quotes de la pròxima edició de CoCon, la trobada de la comunitat d'IAESTE Espanya.",
  },
} satisfies CoConCopy;
