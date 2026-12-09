import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { MapContext } from "./shared";
import { mapHome, mapSettings, mapStaticPage } from "./globals";
import { linkHref, mapLink } from "./links";
import { mapMedia } from "./media";
import { handleFromUrl } from "./socials";

const es: MapContext = { locale: "es", mediaOrigin: "https://cms.test" };
const paragraph = (text: string) => ({
  root: {
    children: [
      { type: "paragraph", children: [{ type: "text", text, format: 0 }] },
    ],
  },
});

describe("links", () => {
  it("maps CMS page keys to the site's routes", () => {
    assert.equal(linkHref({ type: "internal", page: "join" }), "/get-involved");
    assert.equal(
      linkHref({ type: "internal", page: "cocon" }),
      "https://cocon.iaeste.test/",
    );
    assert.equal(linkHref({ type: "internal", page: "posts" }), "/blog");
    assert.equal(linkHref({ type: "internal", page: "legal" }), "/privacy");
    assert.equal(
      linkHref({ type: "internal", page: "interest-form" }),
      "/students#info",
    );
    assert.equal(
      linkHref({ type: "external", url: "https://iaeste.org" }),
      "https://iaeste.org",
    );
  });

  it("needs a label and a target", () => {
    assert.equal(mapLink({ type: "internal", page: "faq" }), undefined);
    assert.equal(mapLink({ label: "Go", type: "internal" }), undefined);
    assert.deepEqual(
      mapLink({ label: " Go ", type: "internal", page: "faq" }),
      {
        label: "Go",
        href: "/faq",
      },
    );
  });
});

describe("mapMedia", () => {
  it("prefers the largest rendition and makes URLs absolute", () => {
    const media = mapMedia(
      {
        id: 1,
        alt: "Alt",
        url: "/api/media/file/a.jpg",
        width: 1200,
        height: 800,
        sizes: {
          card: { url: "/api/media/file/a-800.webp", width: 800, height: 600 },
          hero: { url: null, width: null, height: null },
        },
      },
      "https://cms.test/",
    );
    assert.ok(media);
    assert.equal(media.url, "https://cms.test/api/media/file/a.jpg");
    assert.equal(media.width, 1200);
    assert.deepEqual(Object.keys(media.sizes ?? {}), ["card"]);
  });

  it("ignores unpopulated relations", () => {
    assert.equal(mapMedia(3, "https://cms.test"), undefined);
    assert.equal(mapMedia(null, "https://cms.test"), undefined);
  });
});

describe("mapHome", () => {
  it("maps the hero, audiences, figures and optional sections", () => {
    const home = mapHome(
      {
        hero: {
          heading: "Prácticas",
          subheading: "En el extranjero",
          primaryCta: { label: "Ir", type: "internal", page: "students" },
          secondaryCta: { label: "", type: "internal", page: "committees" },
        },
        audiences: {
          heading: "Para quién",
          students: { title: "Estudiantes", body: "Texto", linkLabel: "Ver" },
          companies: { title: "Empresas" },
          universities: { title: "" },
        },
        about: { heading: "Qué es IAESTE", linkLabel: "Más" },
        stats: [
          { value: "1948", label: "Fundación" },
          { value: "10", label: " " },
        ],
        network: { heading: "", intro: "Sin título" },
        cta: {
          heading: "Empieza",
          button: { label: "Info", type: "internal", page: "interest-form" },
        },
        updatedAt: "2026-09-24T10:00:00.000Z",
      },
      es,
    );

    assert.deepEqual(home.hero, {
      title: "Prácticas",
      lead: "En el extranjero",
      primary: { label: "Ir", href: "/students" },
    });
    assert.deepEqual(
      home.audiences.items.map((item) => [item.key, item.href, item.cta]),
      [
        ["students", "/students", "Ver"],
        ["companies", "/companies", undefined],
      ],
    );
    assert.equal(home.audiences.title, "Para quién");
    assert.deepEqual(home.about, {
      title: "Qué es IAESTE",
      link: { label: "Más", href: "/about" },
    });
    assert.deepEqual(home.facts, [{ value: "1948", label: "Fundación" }]);
    assert.equal(home.network, undefined);
    assert.deepEqual(home.cta, {
      title: "Empieza",
      primary: { label: "Info", href: "/students#info" },
    });
  });

  it("renders a freshly seeded home page with only a hero", () => {
    const home = mapHome({ hero: { heading: "Hola" } }, es);
    assert.equal(home.hero.title, "Hola");
    assert.deepEqual(home.audiences.items, []);
    assert.equal(home.cta, undefined);
    assert.equal(home.updatedAt, "");
  });
});

describe("mapStaticPage", () => {
  it("maps an audience page to sections in page order", () => {
    const page = mapStaticPage(
      "students",
      {
        hero: { heading: "Estudiantes", eyebrow: "Programa" },
        benefits: {
          heading: "Ventajas",
          items: [{ title: "Pagadas", description: "Siempre" }, { title: "" }],
        },
        process: { heading: "Cómo", steps: [{ title: "Paso" }] },
        details: { heading: "Requisitos", body: paragraph("Texto") },
        faq: { heading: "Dudas" },
        cta: { heading: "Empieza", body: "Ya" },
      },
      es,
    );
    assert.equal(page.eyebrow, "Programa");
    assert.equal(page.lead, "");
    assert.deepEqual(
      page.sections.map((section) => [
        section.id,
        section.kind,
        section.heading,
      ]),
      [
        ["benefits", "list", "Ventajas"],
        ["process", "list", "Cómo"],
        ["details", "text", "Requisitos"],
      ],
    );
    const [benefits] = page.sections;
    assert.ok(benefits?.kind === "list");
    assert.deepEqual(benefits.items, [
      { title: "Pagadas", description: "Siempre" },
    ]);
    assert.deepEqual(page.faq, { title: "Dudas" });
    assert.deepEqual(page.closing, { title: "Empieza", lead: "Ya" });
  });

  it("maps the about page history as a timeline", () => {
    const page = mapStaticPage(
      "about",
      {
        hero: { heading: "Quiénes somos" },
        milestones: [{ year: 1948, title: "Fundación" }],
        mission: { heading: "Misión", body: "Uno\n\nDos" },
        team: { heading: "Equipo" },
      },
      { ...es, locale: "en" },
    );
    const history = page.sections.find((section) => section.id === "history");
    assert.ok(history?.kind === "list");
    assert.equal(history.heading, "History");
    assert.equal(history.style, "timeline");
    assert.deepEqual(history.items, [{ label: "1948", title: "Fundación" }]);
    const mission = page.sections.find((section) => section.id === "mission");
    assert.ok(mission?.kind === "text");
    assert.equal(mission.body.length, 2);
    assert.deepEqual(page.team, { title: "Equipo" });
  });

  it("maps the legal global to the privacy page", () => {
    const page = mapStaticPage(
      "privacy",
      {
        privacy: {
          title: "Política de privacidad",
          updatedOn: "2026-09-01T00:00:00.000Z",
          body: paragraph("Datos"),
        },
        legalNotice: { title: "Aviso legal", body: paragraph("Aviso") },
      },
      es,
    );
    assert.equal(page.title, "Política de privacidad");
    assert.equal(page.eyebrow, "Actualizado el 1 de septiembre de 2026");
    assert.deepEqual(
      page.sections.map((section) => [section.id, section.heading]),
      [
        ["privacy", undefined],
        ["legal-notice", "Aviso legal"],
      ],
    );
  });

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

  it("keeps complete contact channels only", () => {
    const page = mapStaticPage(
      "contact",
      {
        hero: { heading: "Contacto" },
        channels: [
          { label: "Empresas", email: "empresas@iaeste.es" },
          { label: "Sin correo" },
        ],
      },
      es,
    );
    assert.deepEqual(page.channels, [
      { label: "Empresas", email: "empresas@iaeste.es" },
    ]);
  });
});

describe("mapSettings", () => {
  it("merges the office address from the contact page", () => {
    const settings = mapSettings(
      {
        emails: { general: "office@iaeste.es", companies: "" },
        socials: [
          {
            platform: "instagram",
            url: "https://www.instagram.com/iaeste_spain/",
          },
          { platform: "myspace", url: "https://myspace.com/iaeste" },
        ],
        footer: { about: "Sobre IAESTE" },
        cookieBanner: { title: "", text: "Usamos cookies." },
      },
      { office: { name: "Oficina", address: "Línea 1\n\n 46022 Valencia " } },
      es,
    );
    assert.deepEqual(settings.emails, { general: "office@iaeste.es" });
    assert.equal(settings.description, "Sobre IAESTE");
    assert.deepEqual(settings.cookieBanner, { text: "Usamos cookies." });
    assert.deepEqual(settings.office, {
      name: "Oficina",
      lines: ["Línea 1", "46022 Valencia"],
    });
    assert.deepEqual(settings.socials, [
      {
        network: "instagram",
        url: "https://www.instagram.com/iaeste_spain/",
        handle: "@iaeste_spain",
      },
    ]);
  });

  it("derives handles from profile URLs", () => {
    assert.equal(
      handleFromUrl(
        "linkedin",
        "https://www.linkedin.com/company/iaeste-spain/",
      ),
      "iaeste-spain",
    );
    assert.equal(
      handleFromUrl("x", "https://x.com/iaeste_spain"),
      "@iaeste_spain",
    );
    assert.equal(
      handleFromUrl("tiktok", "https://www.tiktok.com/@iaeste"),
      "@iaeste",
    );
    assert.equal(
      handleFromUrl("facebook", "https://www.facebook.com/iaeste.es/"),
      "iaeste.es",
    );
  });
});
