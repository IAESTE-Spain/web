import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { CommitteeSection } from "../types";
import type { MapContext } from "./shared";
import type { WireMedia, WireSectionRow } from "./wire";
import {
  mapCommitteePage,
  mapMenu,
  mapPageSummary,
  mapSections,
} from "./sections";

const ctx: MapContext = {
  locale: "ca",
  mediaOrigin: "https://cms.test",
  pages: new Map([
    ["4", { title: "Acull en pràctiques", slug: "acull-en-practiques" }],
  ]),
};

const photo = (id: number, alt = "Foto"): WireMedia => ({
  id,
  alt,
  url: `/api/media/file/${String(id)}.webp`,
  width: 1200,
  height: 800,
  focalX: 40,
  focalY: 60,
});

const paragraph = (text: string) => ({
  root: {
    children: [
      { type: "paragraph", children: [{ type: "text", text, format: 0 }] },
    ],
  },
});

/** The one section a single row maps to. */
function one(row: WireSectionRow): CommitteeSection | undefined {
  const sections = mapSections([{ id: "row", ...row }], ctx);
  assert.ok(sections.length <= 1);
  return sections[0];
}

describe("mapSections", () => {
  it("maps figures, and leaves them out without any", () => {
    assert.deepEqual(
      one({
        blockType: "figures",
        stats: [
          { value: "2007", label: "any de fundació" },
          { value: "", label: "sense valor" },
        ],
      }),
      {
        kind: "figures",
        id: "row",
        facts: [{ value: "2007", label: "any de fundació" }],
      },
    );
    assert.equal(one({ blockType: "figures", stats: [] }), undefined);
  });

  it("keeps the blocks the site fills, with their own heading or none", () => {
    for (const kind of ["upcomingEvents", "latestPosts", "contact"] as const) {
      assert.deepEqual(one({ blockType: kind, heading: " " }), {
        kind,
        id: "row",
      });
    }
    for (const kind of [
      "experiences",
      "team",
      "joinForm",
      "companyForm",
    ] as const) {
      assert.deepEqual(
        one({ blockType: kind, heading: "Títol", intro: "Entrada" }),
        { kind, id: "row", heading: "Títol", intro: "Entrada" },
      );
    }
  });

  it("keeps the questions that have an answer, and needs one", () => {
    const answer = {
      root: {
        type: "root",
        children: [
          {
            type: "paragraph",
            children: [{ type: "text", text: "Sí, cada curs.", format: 0 }],
          },
        ],
      },
    };
    const faq = one({
      blockType: "faq",
      questions: [
        { id: "q1", question: "Hi ha sessions?", answer },
        { id: "q2", question: "Sense resposta" },
        { id: "q3", question: " ", answer },
      ],
    });
    assert.ok(faq?.kind === "faq");
    assert.deepEqual(
      faq.questions.map((item) => item.id),
      ["q1"],
    );
    assert.equal(
      one({ blockType: "faq", questions: [{ question: "Sense resposta" }] }),
      undefined,
    );
  });

  it("links the exchange to the about page, and needs a heading", () => {
    assert.deepEqual(
      one({
        blockType: "exchange",
        heading: "Com funciona",
        linkLabel: "Qui som",
      }),
      {
        kind: "exchange",
        id: "row",
        heading: "Com funciona",
        link: { label: "Qui som", href: "/about" },
      },
    );
    assert.equal(
      one({ blockType: "exchange", intro: "Sense títol" }),
      undefined,
    );
  });

  it("maps a call to action, its button and its image", () => {
    const section = one({
      blockType: "ctaBand",
      heading: "Escriu-nos",
      body: "Et responem.",
      button: { label: "Correu", type: "external", url: "mailto:a@b.cat" },
      image: photo(9),
    });
    assert.ok(section?.kind === "ctaBand");
    assert.equal(section.body, "Et responem.");
    assert.deepEqual(section.button, {
      label: "Correu",
      href: "mailto:a@b.cat",
    });
    assert.equal(section.image?.url, "https://cms.test/api/media/file/9.webp");
    // Without a heading the site closes with the ask to join.
    assert.deepEqual(one({ blockType: "ctaBand" }), {
      kind: "ctaBand",
      id: "row",
    });
  });

  it("maps cards, and leaves them out without items", () => {
    assert.deepEqual(
      one({
        blockType: "cards",
        heading: "Equips",
        items: [{ title: "Empreses", description: "Busca empreses." }, {}],
      }),
      {
        kind: "cards",
        id: "row",
        heading: "Equips",
        items: [{ title: "Empreses", description: "Busca empreses." }],
      },
    );
    assert.equal(one({ blockType: "cards", heading: "Buit" }), undefined);
  });

  it("maps image and text with its side, tone and focal point", () => {
    const section = one({
      blockType: "imageText",
      heading: "Qui som",
      body: paragraph("Som estudiants."),
      image: photo(2),
      imageSide: "left",
      tone: "navy",
    });
    assert.ok(section?.kind === "imageText");
    assert.equal(section.imageSide, "left");
    assert.equal(section.tone, "navy");
    assert.deepEqual(section.image?.focalPoint, { x: 40, y: 60 });
    assert.deepEqual(section.body, [
      {
        type: "paragraph",
        children: [{ type: "text", text: "Som estudiants." }],
      },
    ]);
    const plain = one({ blockType: "imageText", heading: "Només títol" });
    assert.ok(plain?.kind === "imageText");
    assert.equal(plain.imageSide, "right");
    assert.equal(plain.tone, "light");
    assert.equal(one({ blockType: "imageText" }), undefined);
  });

  it("maps a carousel with each photo's caption", () => {
    const section = one({
      blockType: "carousel",
      heading: "Fotos",
      images: [
        { image: photo(1), caption: "Sopar" },
        { image: photo(2, "Assemblea") },
        { image: 3 },
      ],
      tone: "light",
    });
    assert.ok(section?.kind === "carousel");
    assert.deepEqual(
      section.images.map((image) => image.caption ?? image.alt),
      ["Sopar", "Assemblea"],
    );
    assert.equal(
      one({ blockType: "carousel", images: [{ image: 3 }] }),
      undefined,
    );
  });

  it("maps logos with their names and links", () => {
    const section = one({
      blockType: "logos",
      heading: "Amb el suport de",
      logos: [
        {
          image: photo(5, "logo"),
          name: "Universitat de Lleida",
          url: "https://www.udl.cat/",
        },
        { image: photo(6), name: "Paeria" },
      ],
    });
    assert.ok(section?.kind === "logos");
    assert.deepEqual(
      section.logos.map(({ alt, href }) => ({ alt, href })),
      [
        { alt: "Universitat de Lleida", href: "https://www.udl.cat/" },
        { alt: "Paeria", href: undefined },
      ],
    );
  });

  it("maps a quote, and needs its words", () => {
    assert.deepEqual(
      one({
        blockType: "quote",
        quote: "Molt bona experiència.",
        name: "Joan Cabós",
        role: "CEO",
        tone: "navy",
      }),
      {
        kind: "quote",
        id: "row",
        quote: "Molt bona experiència.",
        name: "Joan Cabós",
        role: "CEO",
        tone: "navy",
      },
    );
    assert.equal(one({ blockType: "quote", name: "Ningú" }), undefined);
  });

  it("skips blocks it does not know and keeps the editor's order", () => {
    const sections = mapSections(
      [
        { id: "a", blockType: "contact" },
        { id: "b", blockType: "video" },
        { id: "c", blockType: "team" },
      ],
      ctx,
    );
    assert.deepEqual(
      sections.map((section) => section.id),
      ["a", "c"],
    );
  });
});

describe("committee page links", () => {
  const link = (button: WireSectionRow["button"]) => {
    const section = one({ blockType: "ctaBand", heading: "Títol", button });
    assert.ok(section?.kind === "ctaBand");
    return section.button;
  };

  it("links a published page of the committee in the page's language", () => {
    assert.deepEqual(
      link({
        label: "Empreses",
        type: "committeePage",
        committeePage: { id: 4 },
      }),
      { label: "Empreses", href: "/ca/acull-en-practiques" },
    );
    assert.deepEqual(
      link({ label: "Empreses", type: "committeePage", committeePage: 4 }),
      { label: "Empreses", href: "/ca/acull-en-practiques" },
    );
  });

  it("drops a page that is not one of the committee's published pages", () => {
    assert.equal(
      link({
        label: "Esborrany",
        type: "committeePage",
        committeePage: { id: 8 },
      }),
      undefined,
    );
    assert.equal(
      link({ label: "Sense pàgina", type: "committeePage" }),
      undefined,
    );
  });

  it("goes by the link's type, not by a page left over from another one", () => {
    assert.deepEqual(
      link({
        label: "Uneix-te",
        type: "internal",
        page: "join",
        committeePage: { id: 4 },
      }),
      { label: "Uneix-te", href: "/get-involved" },
    );
  });

  it("builds the menu from the committee's published pages only", () => {
    assert.deepEqual(mapMenu([{ id: 8 }, 4, { id: 4 }], ctx), [
      { title: "Acull en pràctiques", slug: "acull-en-practiques" },
      { title: "Acull en pràctiques", slug: "acull-en-practiques" },
    ]);
    assert.deepEqual(mapMenu([{ id: 4 }], { ...ctx, pages: undefined }), []);
  });
});

describe("mapCommitteePage", () => {
  it("maps the page with its slugs, hero and sections", () => {
    const page = mapCommitteePage(
      {
        id: 4,
        title: "Acull en pràctiques",
        slug: "acull-en-practiques",
        updatedAt: "2026-10-10T10:00:00.000Z",
        hero: { heading: "Col·labora amb IAESTE Lleida", image: photo(1) },
        sections: [{ id: "q", blockType: "quote", quote: "Molt bé." }],
        seo: { title: "Empreses" },
        committee: { id: 1, slug: "lleida" },
      },
      {
        id: 4,
        slug: { es: "acoge-en-practicas", en: null, ca: "acull-en-practiques" },
      },
      ctx,
      "lleida",
    );
    assert.ok(page);
    assert.equal(page.id, "4");
    assert.equal(page.title, "Acull en pràctiques");
    assert.deepEqual(page.slugs, {
      es: "acoge-en-practicas",
      en: "acoge-en-practicas",
      ca: "acull-en-practiques",
    });
    assert.equal(page.hero.title, "Col·labora amb IAESTE Lleida");
    assert.equal(page.sections[0]?.kind, "quote");
    assert.equal(page.seo?.title, "Empreses");
  });

  it("refuses a page of another committee or with no committee", () => {
    const wire = { id: 5, title: "Partners", slug: "partners" };
    assert.equal(
      mapCommitteePage(
        { ...wire, committee: { id: 2, slug: "madrid" } },
        undefined,
        ctx,
        "lleida",
      ),
      null,
    );
    assert.equal(mapCommitteePage(wire, undefined, ctx, "lleida"), null);
  });

  it("gives an untitled draft its id as the slug", () => {
    assert.equal(mapPageSummary({ id: 12 }, undefined).slug, "12");
  });
});
