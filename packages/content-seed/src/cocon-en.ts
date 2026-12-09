import type { CoConCopy } from "./cocon";
import { coconPoliciesEn } from "./cocon-policies";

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
  information: {
    heading: "General information",
    intro: "Dates, accommodation, venues and activities for the gathering.",
    items: [
      {
        title: "Dates and venue",
        description: "Valencia, 22–25 April 2027 (22 arrival, 25 departure).",
      },
      {
        title: "Accommodation",
        description:
          "- Urban Youth Hostel ([View map](https://maps.app.goo.gl/zs6GQ59hefJrtnzT8)). Airport: metro L5. University: metro L6 or bus 99.\n- Purple Nest ([View map](https://maps.app.goo.gl/HNyWhus8jDexJ5tY6)). Airport: metro L3 or L5. University: bus 71.",
      },
      {
        title: "Venues",
        description:
          "- Workshops: Casa del Alumno, Universitat Politècnica de València ([View map](https://maps.app.goo.gl/a2aXYo71arVvTHSs7)). Workshops start at 9:30.\n- Dinners: Falla Luis Lamarca Velázquez ([View map](https://maps.app.goo.gl/u4NMsifp6c5BSP8q8)).",
      },
      {
        title: "Pre & post activities",
        description:
          "- Pre-activity tour: meeting point at Colón metro stop ([View map](https://maps.app.goo.gl/oMZ5QGRmPBRfnKHP9)).\n- Post-activity tour: Príncipe Felipe Science Museum, City of Arts and Sciences ([View map](https://maps.app.goo.gl/NNk8r6qp3TYeyawg9)).",
      },
    ],
  },
  arrival: {
    heading: "Arrival and transport",
    intro: "Meeting points, transfers and travel recommendations.",
    items: [
      {
        title: "Getting to Valencia",
        description:
          "- Option 1: fly into Valencia (VLC), the nearest airport. From there, take the metro straight to your accommodation: L5 for Urban Youth Hostel or L3/L5 for Purple Nest (25–35 min, €4.80).\n- Option 2: fly into Madrid-Barajas (MAD) if you are looking for a cheaper flight and train combination or have no other option. From T4 (free shuttle bus from T1, T2 or T3), take Cercanías line C1 to Madrid-Chamartín (12 min) and then the AVE high-speed train to Valencia-Joaquín Sorolla (2 h, €30). You can buy train tickets on [Renfe](https://www.renfe.com/es/en). Estimated total time: 3–4 h from landing. Allow time for possible delays and buy tickets in advance.\n- Option 3: fly into Alicante (ALC). Take the C6 bus to Alicante-Terminal train station and from there a [Renfe](https://www.renfe.com/es/en) train to Valencia Estació del Nord or Joaquín Sorolla. Estimated time: 2 h 30 min – 3 h, €30. Allow time for possible delays and buy tickets in advance.",
      },
      {
        title: "Meeting points",
        description:
          "Thursday 15:00–19:00: check-in at your hostel and meeting point at Colón metro stop for the pre-conference tour.",
      },
      {
        title: "Local transport",
        description:
          "To reach UPV: metro L6 or bus 99 from Urban Youth Hostel, and bus 71 from Purple Nest.\n\nThe SUMA 10 pass costs €6.50 (card included) and covers 10 journeys by bus, metro and tram around Valencia, including transfers. You can buy it from the ticket machines at metro stations, and it is much cheaper than buying single tickets (€0.54 per journey compared with €1.50–2).",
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
          { time: "09:30 - 12:30", title: "Workshops" },
          { time: "12:30 - 13:30", title: "Lunch" },
          { time: "13:30 - 14:00", title: "Group photo" },
          { time: "14:00 - 17:00", title: "Workshops" },
          { time: "17:00 - 19:30", title: "Free time" },
          { time: "19:30", title: "Dinner & National Evening" },
        ],
      },
      {
        day: "Saturday",
        slots: [
          { time: "08:00 - 09:00", title: "Breakfast" },
          { time: "09:00 - 09:30", title: "Transfer to university" },
          { time: "09:30 - 12:30", title: "Workshops" },
          { time: "12:30 - 14:00", title: "Lunch" },
          { time: "14:00 - 17:00", title: "Workshops" },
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
    items: [
      {
        title: "250 €",
        description:
          "What the fee includes (additional transportation, insurance, visa expenses or extra nights are not included):\n- 3 nights of accommodation + 3 breakfasts.\n- 3 lunches, Thursday and Friday dinners, and coffee-break snacks.\n- Venue rental.\n- Welcome pack.\n\n[Register for CoCon](https://forms.gle/ds33rB5YNo2cU3tG8).",
      },
    ],
  },
  team: {
    heading: "CoCon team",
    intro: "The organisers and contact channels.",
    items: [
      {
        title: "Before & during the event",
        description:
          "- Events Coordinator of Spain and Valencia · Lucía Wenhua Torres (+34 635 95 28 10 · events.iaeste@gmail.com)\n- President of LC Valencia · Vicente Galdón (+34 601 21 83 81 · vtegaldongonzalez@gmail.com)\n- Treasurer of LC Valencia · Ángel Moreno Arcas (+34 634 50 66 75 · iaestevalencia@gmail.com)\n- Spanish Representative in CoReMa · Alba Casorrán (+34 658 583 932 · albacasorran.iaeste@gmail.com)\n- Connect Region Event Coordinator and Regional Vice-Coordinator · Vaëa Tesan (+33 6 62 80 26 49 · iaestecore@gmail.com)",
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
          "- Laura Crespo Reche · Marketing Coordinator of Spain and Valencia\n  +34 644 81 77 13 · laura.crespo136@gmail.com\n\nThe Trust Person is a point of contact for anyone who feels they may be, or may have been, in an unsafe, uncomfortable or unwanted situation, or who has witnessed someone else in one. They keep your information confidential and take appropriate action, always with your consent. You can get in touch by email, phone call or WhatsApp message.",
      },
      ...coconPoliciesEn,
    ],
  },
  seo: {
    title: "CoCon",
    description:
      "General information, programme, workshops, accommodation and fees for the next CoCon edition, the IAESTE Spain community gathering.",
  },
} satisfies CoConCopy;
