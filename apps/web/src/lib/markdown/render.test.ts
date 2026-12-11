import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { NATIONAL_SITE } from "@iaeste/validators/site";

import { renderCoconMarkdown } from "@/app/cocon/markdown";
import { contentFor } from "@/lib/content";
import { localizedPath, matchPath } from "@/lib/routes";
import { renderLlmsTxt } from "./llms";
import { renderMarkdown } from "./render";
import { richTextToMarkdown } from "./rich-text";
import { titledItem } from "./sections";

const content = contentFor(NATIONAL_SITE);
const absolute = (path: string) => `https://iaeste.test${path}`;

async function render(path: string) {
  const match = matchPath(path);
  assert.ok(match, `no route for ${path}`);
  return renderMarkdown(match, absolute, NATIONAL_SITE);
}

async function renderPage(path: string): Promise<string> {
  const markdown = await render(path);
  assert.ok(markdown, `no markdown for ${path}`);
  return markdown;
}

describe("a post with a link to a page of the site", () => {
  it("points it at the page in each language", async () => {
    for (const [path, link] of [
      [
        "/blog/como-funciona-el-intercambio",
        "[Déjanos tus datos](https://iaeste.test/estudiantes#info)",
      ],
      [
        "/en/blog/how-the-exchange-works",
        "[Leave your details](https://iaeste.test/en/students#info)",
      ],
    ] as const) {
      const markdown = await renderPage(path);
      assert.ok(markdown.includes(link), path);
    }
  });
});

describe("richTextToMarkdown", () => {
  it("renders every block type", () => {
    const markdown = richTextToMarkdown([
      { type: "heading", level: 2, text: "Heading" },
      {
        type: "paragraph",
        children: [
          { type: "text", text: "Plain " },
          { type: "text", text: "bold", bold: true },
          { type: "text", text: " and " },
          { type: "link", text: "a link", href: "/students" },
        ],
      },
      {
        type: "list",
        items: [
          [{ type: "text", text: "one" }],
          [{ type: "text", text: "two" }],
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [[{ type: "text", text: "first" }]],
      },
      { type: "quote", text: "Quoted", cite: "Someone" },
      { type: "heading", level: 4, text: "Small" },
      { type: "rule" },
    ]);
    assert.equal(
      markdown,
      [
        "## Heading",
        "Plain **bold** and [a link](/students)",
        "- one\n- two",
        "1. first",
        "> Quoted\n>\n> — Someone",
        "#### Small",
        "---",
      ].join("\n\n"),
    );
  });

  it("escapes markdown syntax in text", () => {
    const markdown = richTextToMarkdown([
      { type: "paragraph", children: [{ type: "text", text: "a *b* [c]" }] },
    ]);
    assert.equal(markdown, "a \\*b\\* \\[c\\]");
  });
});

describe("renderMarkdown", () => {
  it("renders the home page with its title and facts", async () => {
    const home = await content.getHomePage("es");
    const markdown = await renderPage("/");
    assert.ok(markdown.startsWith(`# ${home.hero.title}\n`));
    const [fact] = home.facts;
    assert.ok(fact);
    assert.ok(markdown.includes(`**${fact.value}** ${fact.label}`));
    assert.match(markdown, /\[English\]\(https:\/\/iaeste\.test\/en\.md\)/);
  });

  it("renders a detail page from the content layer", async () => {
    const [experience] = await content.listExperiences("en");
    assert.ok(experience);
    const markdown = await renderPage(
      localizedPath("en", "/experiences/[slug]", { slug: experience.slug }),
    );
    assert.ok(markdown.startsWith(`# ${experience.title}\n`));
    assert.ok(markdown.includes(experience.quote));
    // The Spanish alternate uses the Spanish slug.
    assert.ok(
      markdown.includes(
        absolute(
          `${localizedPath("es", "/experiences/[slug]", { slug: experience.slugs.es })}.md`,
        ),
      ),
    );
  });

  it("links internal content routes to their localised public URL", async () => {
    const markdown = await renderPage("/estudiantes");
    assert.match(markdown, /\(https:\/\/iaeste\.test\/estudiantes#info\)/);
  });

  it("gives the students page the join texts, and the national site no join page", async () => {
    const join = await content.getStaticPage("get-involved", "es");
    const markdown = await renderPage("/estudiantes");
    for (const section of join.sections) {
      assert.ok(markdown.includes(`## ${section.heading ?? ""}`));
    }
    assert.equal(await render("/unete"), null);
  });

  it("returns null for content that does not exist", async () => {
    assert.equal(await render("/blog/no-existe"), null);
  });

  it("renders a committee's page from its sections", async () => {
    const match = matchPath("/ca/acull-en-practiques");
    assert.ok(match);
    const markdown = await renderMarkdown(match, absolute, "lleida");
    assert.ok(markdown);
    assert.ok(markdown.startsWith("# Acull en pràctiques\n"));
    assert.match(markdown, /\[Envia'ns un correu\]\(mailto:iaeste@udl\.cat\)/);
    assert.match(markdown, /## Talent internacional, de manera senzilla/);
    assert.match(markdown, /> Joan Cabós, CEO de Factory Data/);
    assert.match(
      markdown,
      /\[Com funciona per a empreses\]\(https:\/\/iaeste\.test\/ca\/empreses\)/,
    );
    assert.match(
      markdown,
      /\[Español\]\(https:\/\/iaeste\.test\/acoge-en-practicas\.md\)/,
    );
    assert.equal(await renderMarkdown(match, absolute, NATIONAL_SITE), null);
  });

  it("renders a committee's about page in the order of its sections", async () => {
    const match = matchPath("/sobre-nosotros");
    assert.ok(match);
    const markdown = await renderMarkdown(match, absolute, "lleida");
    assert.ok(markdown);
    const headings = [...markdown.matchAll(/^## (.+)$/gm)].map(
      (heading) => heading[1],
    );
    assert.deepEqual(headings, [
      "Un comité de estudiantes de la UdL",
      "El comité, en fotos",
      "El equipo",
      "Con el apoyo de",
      "Dónde encontrarnos",
      "Únete al comité",
    ]);
    assert.match(markdown, /- \[Alumni UdL\]\(https:\/\/alumni\.udl\.cat\/\)/);
  });

  it("nests a card's own bullets and paragraphs under its title", async () => {
    const markdown = await renderCoconMarkdown("es");
    assert.equal(
      titledItem("**Alojamientos.**", "- Urban Youth Hostel\n- Purple Nest"),
      "- **Alojamientos.**\n  - Urban Youth Hostel\n  - Purple Nest",
    );
    assert.equal(
      titledItem("**Transporte.**", "Metro.\n\nBono."),
      "- **Transporte.** Metro.\n\n  Bono.",
    );
    assert.match(markdown, /^- \*\*Transporte local\.\*\* Bono SUMA 10/m);
  });

  it("links each CoCon place's name to its map, then how to get there", async () => {
    const markdown = await renderCoconMarkdown("es");
    assert.match(
      markdown,
      /^- \[\*\*Purple Nest\*\*\]\(https:\/\/maps\.app\.goo\.gl\/\w+\)\. Aeropuerto: Metro L3 · L5\. Universidad: Bus 71\.$/m,
    );
  });

  it("numbers each CoCon airport's steps under it", async () => {
    const markdown = await renderCoconMarkdown("es");
    assert.match(
      markdown,
      /^- \*\*MAD, Madrid-Barajas\.\*\* .* Tiempo: 3–4 h\. Precio: 30 €\.\n\n {2}1\. Desde la T4 .*\n {2}2\. Allí, el AVE/m,
    );
  });

  it("gives CoCon's trust person with their contact details", async () => {
    const markdown = await renderCoconMarkdown("es");
    assert.match(
      markdown,
      /^- \*\*Persona de confianza\.\*\* \*\*.+\*\* · .+ · \+34 .+ · .+@.+\n\n {2}La persona de confianza/m,
    );
  });

  it("lists every page in llms.txt", async () => {
    const llms = await renderLlmsTxt(absolute, NATIONAL_SITE);
    assert.ok(llms.startsWith("# IAESTE Spain\n"));
    assert.ok(llms.includes("https://iaeste.test/estudiantes.md"));
    assert.ok(llms.includes("https://iaeste.test/en/students.md"));
    // A committee post shown nationally is canonical on the committee's host.
    assert.ok(!llms.includes("lleida-acogio-la-asamblea-general"));
  });

  it("lists only a committee site's own pages in its llms.txt", async () => {
    const origin = "https://lleida.iaeste.test";
    const llms = await renderLlmsTxt((path) => `${origin}${path}`, "lleida");
    assert.ok(llms.startsWith("# IAESTE LC Lleida\n"));
    assert.ok(llms.includes(`${origin}/ca/acull-en-practiques.md`));
    assert.ok(
      llms.includes(`${origin}/blog/lleida-acogio-la-asamblea-general.md`),
    );
    assert.doesNotMatch(llms, /\/es\/(estudiantes|faq)\.md/);
  });
});
