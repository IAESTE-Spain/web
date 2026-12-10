import type { CoConCopy } from "./cocon";
import { coconPoliciesEn } from "./cocon-policies";
import { coconMembers } from "./cocon-team";

export const coconEn = {
  hero: {
    heading: "CoCon 2027",
    subheading:
      "The gathering to share ideas, learn and connect with the IAESTE community.",
    primaryCta: {
      label: "Register here",
      type: "external" as const,
      url: "https://forms.gle/ds33rB5YNo2cU3tG8",
    },
  },
  dateline: "22–25 April 2027 · València",
  information: {
    heading: "Where everything is",
    intro: "Where you'll sleep, learn, eat and meet for the tours.",
    places: [
      {
        name: "Urban Youth Hostel",
        kind: "stay",
        mapUrl: "https://maps.app.goo.gl/zs6GQ59hefJrtnzT8",
        routes: [
          { to: "Airport", lines: "Metro L5" },
          { to: "University", lines: "Metro L6 · Bus 99" },
        ],
      },
      {
        name: "Purple Nest",
        kind: "stay",
        mapUrl: "https://maps.app.goo.gl/HNyWhus8jDexJ5tY6",
        routes: [
          { to: "Airport", lines: "Metro L3 · L5" },
          { to: "University", lines: "Bus 71" },
        ],
      },
      {
        name: "Casa del Alumno, Universitat Politècnica de València",
        kind: "workshops",
        detail: "Workshops start at 9:30.",
        mapUrl: "https://maps.app.goo.gl/a2aXYo71arVvTHSs7",
      },
      {
        name: "Falla Luis Lamarca Velázquez",
        kind: "dinners",
        detail: "Thursday and Friday dinners.",
        mapUrl: "https://maps.app.goo.gl/u4NMsifp6c5BSP8q8",
      },
      {
        name: "Colón metro stop",
        kind: "tour",
        detail: "Meeting point for the pre-conference tour on Thursday.",
        mapUrl: "https://maps.app.goo.gl/oMZ5QGRmPBRfnKHP9",
      },
      {
        name: "Príncipe Felipe Science Museum",
        kind: "tour",
        detail:
          "Post-conference tour at the City of Arts and Sciences on Sunday.",
        mapUrl: "https://maps.app.goo.gl/NNk8r6qp3TYeyawg9",
      },
    ],
  },
  arrival: {
    heading: "Arrival and transport",
    intro: "How to get to València and around the city.",
    journeys: [
      {
        code: "VLC",
        name: "Valencia airport",
        note: "The nearest airport.",
        duration: "25–35 min",
        price: "€4.80",
        steps:
          "Metro straight to your accommodation: L5 for Urban Youth Hostel, L3 or L5 for Purple Nest.",
      },
      {
        code: "MAD",
        name: "Madrid-Barajas",
        note: "If you are looking for a cheaper flight and train combination or have no other option.",
        duration: "3–4 h",
        price: "€30",
        steps:
          "From T4 (free shuttle bus from T1, T2 or T3), take Cercanías line C1 to Madrid-Chamartín (12 min).\nThen the AVE high-speed train to Valencia-Joaquín Sorolla (2 h). Buy tickets in advance on [Renfe](https://www.renfe.com/es/en) and allow time for delays.",
      },
      {
        code: "ALC",
        name: "Alicante",
        duration: "2 h 30 min – 3 h",
        price: "€30",
        steps:
          "Take the C6 bus to Alicante-Terminal station.\nFrom there, a [Renfe](https://www.renfe.com/es/en) train to Valencia Estació del Nord or Joaquín Sorolla. Buy tickets in advance and allow time for delays.",
      },
    ],
    items: [
      {
        title: "Local transport",
        description:
          "SUMA 10 pass: 10 journeys by metro, bus and tram for €6.50, transfers and card included. Buy it from the metro ticket machines; a single ticket costs €1.50–2.",
      },
    ],
  },
  programme: {
    heading: "Programme",
    intro: "You already know the drill if you've been before ;)",
    days: [
      {
        day: "Thursday",
        slots: [
          { time: "15:00 - 19:00", title: "Check-in & pre-conference tour" },
          { time: "19:00 - 21:00", title: "Free time" },
          {
            time: "21:00",
            title: "Country presentations & get to know each other",
          },
        ],
      },
      {
        day: "Friday",
        slots: [
          { time: "08:00 - 09:00", title: "Breakfast" },
          { time: "09:00 - 09:30", title: "Transfer to university" },
          {
            time: "09:30 - 12:30",
            title: "Workshops\n(description coming soon)",
          },
          { time: "12:30 - 13:30", title: "Lunch" },
          { time: "13:30 - 14:00", title: "Group photo" },
          {
            time: "14:00 - 17:00",
            title: "Workshops\n(description coming soon)",
          },
          { time: "17:00 - 19:30", title: "Free time" },
          { time: "19:30", title: "Dinner & National Evening" },
        ],
      },
      {
        day: "Saturday",
        slots: [
          { time: "08:00 - 09:00", title: "Breakfast" },
          { time: "09:00 - 09:30", title: "Transfer to university" },
          {
            time: "09:30 - 12:30",
            title: "Workshops\n(description coming soon)",
          },
          { time: "12:30 - 14:00", title: "Lunch" },
          {
            time: "14:00 - 17:00",
            title: "Workshops\n(description coming soon)",
          },
          { time: "17:00 - 19:30", title: "Free time" },
          { time: "19:30", title: "Dinner & International Evening" },
        ],
      },
      {
        day: "Sunday",
        slots: [
          { time: "08:00 - 09:30", title: "Breakfast" },
          { time: "09:30 - 11:00", title: "Check-out" },
          { time: "11:00 - 13:30", title: "Post-conference tour" },
        ],
      },
    ],
  },
  workshops: {
    heading: "Workshops",
    intro:
      "Hands-on sessions to learn, share ideas and take practical tools back to your committee.",
    sessions: [
      { label: "Friday morning", time: "09:30–12:30", workshops: [] },
      { label: "Friday afternoon", time: "14:00–17:00", workshops: [] },
      { label: "Saturday morning", time: "09:30–12:30", workshops: [] },
      { label: "Saturday afternoon", time: "14:00–17:00", workshops: [] },
    ],
    items: [
      {
        title: "What to expect",
        description:
          "The final line-up is still taking shape, with topics on the table such as leadership, committee management, the art of delegation, exchange strategy, improving jobraising or how to become a workshop leader, among many others.",
      },
    ],
  },
  fees: {
    heading: "Fee",
    intro: "Registration fee for participants.",
    amount: "250 €",
    included:
      "3 nights of accommodation and 3 breakfasts\n3 lunches, Thursday and Friday dinners, and coffee-break snacks\nVenue rental\nWelcome pack",
    excluded: "Additional transport\nInsurance\nVisa expenses\nExtra nights",
  },
  team: {
    heading: "CoCon team",
    intro: "The organisers and contact channels.",
    members: coconMembers("en"),
  },
  policies: {
    heading: "Wellbeing and policies",
    intro: "A safe, respectful and inclusive gathering for everyone.",
    contact: {
      title: "Trust person",
      description:
        "The Trust Person is a point of contact for anyone who feels they may be, or may have been, in an unsafe, uncomfortable or unwanted situation, or who has witnessed someone else in one. They keep your information confidential and take appropriate action, always with your consent. You can get in touch by email, phone call or WhatsApp message.",
      name: "Laura Crespo Reche",
      role: "Marketing Coordinator of Spain and Valencia",
      phone: "+34 644 81 77 13",
      email: "laura.crespo136@gmail.com",
    },
    items: coconPoliciesEn,
  },
  seo: {
    title: "CoCon",
    description:
      "General information, programme, workshops, accommodation and fees for the next CoCon edition, the IAESTE Spain community gathering.",
  },
} satisfies CoConCopy;
