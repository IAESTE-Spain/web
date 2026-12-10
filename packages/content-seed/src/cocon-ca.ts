import type { CoConCopy } from "./cocon";
import { coconPoliciesCa } from "./cocon-policies";
import { coconMembers } from "./cocon-team";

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
  dateline: "22–25 d'abril de 2027 · València",
  information: {
    heading: "On és tot",
    intro: "On dormiràs, faràs els tallers, soparàs i quedaràs per als tours.",
    places: [
      {
        name: "Urban Youth Hostel",
        kind: "stay",
        mapUrl: "https://maps.app.goo.gl/zs6GQ59hefJrtnzT8",
        routes: [
          { to: "Aeroport", lines: "Metro L5" },
          { to: "Universitat", lines: "Metro L6 · Bus 99" },
        ],
      },
      {
        name: "Purple Nest",
        kind: "stay",
        mapUrl: "https://maps.app.goo.gl/HNyWhus8jDexJ5tY6",
        routes: [
          { to: "Aeroport", lines: "Metro L3 · L5" },
          { to: "Universitat", lines: "Bus 71" },
        ],
      },
      {
        name: "Casa de l'Alumne, Universitat Politècnica de València",
        kind: "workshops",
        detail: "Els tallers comencen a les 9:30 h.",
        mapUrl: "https://maps.app.goo.gl/a2aXYo71arVvTHSs7",
      },
      {
        name: "Falla Luis Lamarca Velázquez",
        kind: "dinners",
        detail: "Els sopars de dijous i divendres.",
        mapUrl: "https://maps.app.goo.gl/u4NMsifp6c5BSP8q8",
      },
      {
        name: "Parada de metro Colón",
        kind: "tour",
        detail: "Punt de trobada del tour preconferència, el dijous.",
        mapUrl: "https://maps.app.goo.gl/oMZ5QGRmPBRfnKHP9",
      },
      {
        name: "Museu de les Ciències Príncep Felip",
        kind: "tour",
        detail:
          "Tour postconferència a la Ciutat de les Arts i les Ciències, el diumenge.",
        mapUrl: "https://maps.app.goo.gl/NNk8r6qp3TYeyawg9",
      },
    ],
  },
  arrival: {
    heading: "Arribada i transport",
    intro: "Com arribar a València i moure-te per la ciutat.",
    journeys: [
      {
        code: "VLC",
        name: "Aeroport de València",
        note: "L'aeroport més proper.",
        duration: "25–35 min",
        price: "4,80 €",
        steps:
          "Metro directe a l'allotjament: L5 per a Urban Youth Hostel, L3 o L5 per a Purple Nest.",
      },
      {
        code: "MAD",
        name: "Madrid-Barajas",
        note: "Si busques una combinació més econòmica de vol i tren o no tens cap altra opció.",
        duration: "3–4 h",
        price: "30 €",
        steps:
          "Des de la T4 (autobús gratuït des de T1, T2 o T3), agafa la línia C1 de Rodalies (Cercanías) fins a Madrid-Chamartín (12 min).\nAllà, l'AVE fins a València-Joaquín Sorolla (2 h). Compra els bitllets amb antelació a [Renfe](https://www.renfe.com/es/ca) i deixa marge per possibles retards.",
      },
      {
        code: "ALC",
        name: "Alacant",
        duration: "2 h 30 min – 3 h",
        price: "30 €",
        steps:
          "Agafa l'autobús C6 fins a l'estació d'Alacant-Terminal.\nDes d'allà, un tren de [Renfe](https://www.renfe.com/es/ca) a València Estació del Nord o Joaquín Sorolla. Compra els bitllets amb antelació i deixa marge per possibles retards.",
      },
    ],
    items: [
      {
        title: "Transport local",
        description:
          "Abonament SUMA 10: 10 viatges en metro, autobús i tramvia per 6,50 €, amb transbordaments i targeta inclosos. Es compra a les màquines del metro; un bitllet solt costa 1,50–2 €.",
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
          { time: "09:30 - 12:30", title: "Tallers\n(descripció pròximament)" },
          { time: "12:30 - 13:30", title: "Dinar" },
          { time: "13:30 - 14:00", title: "Foto de grup" },
          { time: "14:00 - 17:00", title: "Tallers\n(descripció pròximament)" },
          { time: "17:00 - 19:30", title: "Temps lliure" },
          { time: "19:30", title: "Sopar i nit nacional" },
        ],
      },
      {
        day: "Dissabte",
        slots: [
          { time: "08:00 - 09:00", title: "Esmorzar" },
          { time: "09:00 - 09:30", title: "Trasllat a la universitat" },
          { time: "09:30 - 12:30", title: "Tallers\n(descripció pròximament)" },
          { time: "12:30 - 14:00", title: "Dinar" },
          { time: "14:00 - 17:00", title: "Tallers\n(descripció pròximament)" },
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
    sessions: [
      { label: "Divendres al matí", time: "09:30–12:30", workshops: [] },
      { label: "Divendres a la tarda", time: "14:00–17:00", workshops: [] },
      { label: "Dissabte al matí", time: "09:30–12:30", workshops: [] },
      { label: "Dissabte a la tarda", time: "14:00–17:00", workshops: [] },
    ],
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
    amount: "250 €",
    included:
      "3 nits d'allotjament i 3 esmorzars\n3 dinars, sopars de dijous i divendres i menjar dels descansos\nLloguer dels espais\nWelcome pack",
    excluded: "Transport addicional\nAssegurança\nVisat\nNits extra",
  },
  team: {
    heading: "Equip CoCon",
    intro: "Les persones organitzadores i els canals de contacte.",
    members: coconMembers("ca"),
  },
  policies: {
    heading: "Benestar i normes",
    intro: "Una trobada segura, respectuosa i inclusiva per a tothom.",
    contact: {
      title: "Persona de confiança",
      description:
        "La persona de confiança és un punt de contacte per a qui senti que es troba o pot haver-se trobat en una situació insegura, incòmoda o no desitjada, o per a qui n'hagi presenciat una. Mantindrà la informació confidencial i prendrà les mesures adequades, sempre amb el teu consentiment. Pots contactar-hi per correu electrònic, trucada telefònica o missatge de WhatsApp.",
      name: "Laura Crespo Reche",
      role: "Coordinadora de Màrqueting d'Espanya i València",
      phone: "+34 644 81 77 13",
      email: "laura.crespo136@gmail.com",
    },
    items: coconPoliciesCa,
  },
  seo: {
    title: "CoCon",
    description:
      "Informació general, programa, tallers, allotjament i quotes de la pròxima edició de CoCon, la trobada de la comunitat d'IAESTE Espanya.",
  },
} satisfies CoConCopy;
