import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { MapContext } from "./shared";
import { mapStaticPage } from "./globals";

const es: MapContext = { locale: "es", mediaOrigin: "https://cms.test" };

describe("mapStaticPage for CoCon", () => {
  it("lists CoCon's organisers with whatever details they have", () => {
    const page = mapStaticPage(
      "cocon",
      {
        hero: { heading: "CoCon" },
        team: {
          heading: "Equipo",
          members: [
            { name: "Ana", role: "Eventos", email: "ana@iaeste.es" },
            { name: "Luis", phone: "600 00 00 00", photo: 7 },
            { role: "Sin nombre" },
          ],
        },
      },
      es,
    );
    assert.deepEqual(page.sections, [
      {
        kind: "people",
        id: "team",
        heading: "Equipo",
        people: [
          { name: "Ana", role: "Eventos", email: "ana@iaeste.es" },
          { name: "Luis", phone: "600 00 00 00" },
        ],
      },
    ]);
  });

  it("gives the workshops and wellbeing pages their own photo when it is uploaded", () => {
    const photo = {
      id: 9,
      alt: "Delegaciones",
      url: "/api/media/file/norway.jpg",
      width: 2400,
      height: 1600,
    };
    const page = mapStaticPage(
      "cocon",
      {
        hero: { heading: "CoCon" },
        workshops: {
          heading: "Talleres",
          pageImage: photo,
          items: [{ title: "A" }],
        },
        policies: { heading: "Normas", pageImage: 9, items: [{ title: "B" }] },
      },
      es,
    );
    const images = Object.fromEntries(
      page.sections.map((section) => [
        section.id,
        section.kind === "list" ? section.image : "not a list",
      ]),
    );
    // An unpopulated relation (a bare id) gives no photo, so the page keeps CoCon's.
    assert.deepEqual(images, {
      workshops: {
        url: "https://cms.test/api/media/file/norway.jpg",
        width: 2400,
        height: 1600,
        alt: "Delegaciones",
      },
      policies: undefined,
    });
  });

  it("keeps CoCon's trust person apart from the policy cards", () => {
    const policies = (contact: object) =>
      mapStaticPage(
        "cocon",
        {
          hero: { heading: "CoCon" },
          policies: {
            heading: "Normas",
            contact,
            items: [{ title: "Cancelación" }],
          },
        },
        es,
      ).sections;
    const section = {
      kind: "list",
      id: "policies",
      heading: "Normas",
      style: "cards",
      items: [{ title: "Cancelación" }],
    };
    assert.deepEqual(
      policies({ title: "Persona de confianza", name: "Ana", phone: "600" }),
      [
        {
          ...section,
          contact: { name: "Ana", phone: "600", title: "Persona de confianza" },
        },
      ],
    );
    assert.deepEqual(policies({ title: "Persona de confianza" }), [section]);
  });

  it("shows CoCon's places without cards, keeping complete routes only", () => {
    const page = mapStaticPage(
      "cocon",
      {
        hero: { heading: "CoCon" },
        information: {
          heading: "Dónde está todo",
          places: [
            {
              name: "Purple Nest",
              kind: "stay",
              routes: [{ to: "Universidad", lines: "Bus 71" }, { to: "Metro" }],
            },
            { name: "Sin tipo" },
            { name: "Tipo desconocido", kind: "party" },
            { kind: "tour" },
          ],
        },
      },
      es,
    );
    assert.deepEqual(page.sections, [
      {
        kind: "list",
        id: "information",
        heading: "Dónde está todo",
        style: "cards",
        items: [],
        places: [
          {
            name: "Purple Nest",
            kind: "stay",
            routes: [{ to: "Universidad", lines: "Bus 71" }],
          },
        ],
      },
    ]);
  });

  it("splits CoCon's airport steps and fee lists into lines", () => {
    const page = mapStaticPage(
      "cocon",
      {
        hero: { heading: "CoCon" },
        arrival: {
          heading: "Llegada",
          journeys: [
            { code: "MAD", name: "Madrid", steps: "Cercanías C1\n\n  AVE  \n" },
            { code: "ALC" },
          ],
        },
        fees: {
          heading: "Cuota",
          amount: "250 €",
          included: "Alojamiento\nComidas",
          excluded: "",
        },
      },
      es,
    );
    assert.deepEqual(page.sections, [
      {
        kind: "list",
        id: "arrival",
        heading: "Llegada",
        style: "cards",
        items: [],
        journeys: [
          { code: "MAD", name: "Madrid", steps: ["Cercanías C1", "AVE"] },
        ],
      },
      {
        kind: "list",
        id: "fees",
        heading: "Cuota",
        style: "cards",
        items: [],
        fee: {
          amount: "250 €",
          included: ["Alojamiento", "Comidas"],
          excluded: [],
        },
      },
    ]);
  });

  it("keeps CoCon's sessions, empty ones included, and their titled workshops", () => {
    const page = mapStaticPage(
      "cocon",
      {
        hero: { heading: "CoCon" },
        workshops: {
          heading: "Talleres",
          sessions: [
            {
              label: "Viernes por la mañana",
              time: "09:30–12:30",
              workshops: [
                { title: "Liderazgo", slug: "liderazgo", level: "basic" },
                { title: "Sin nivel conocido", level: "expert" },
                { leaders: "Sin título" },
              ],
            },
            { label: "Viernes por la tarde", workshops: [] },
            { time: "14:00" },
          ],
        },
      },
      es,
    );
    assert.deepEqual(page.sections, [
      {
        kind: "list",
        id: "workshops",
        heading: "Talleres",
        style: "cards",
        items: [],
        sessions: [
          {
            label: "Viernes por la mañana",
            time: "09:30–12:30",
            workshops: [
              { title: "Liderazgo", slug: "liderazgo", level: "basic" },
              { title: "Sin nivel conocido" },
            ],
          },
          { label: "Viernes por la tarde", workshops: [] },
        ],
      },
    ]);
  });
});
