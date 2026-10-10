import assert from "node:assert/strict";
import { it } from "node:test";
import { ValidationError } from "payload";

import type { CommitteePage } from "../../payload-types";
import type { TestCms } from "./cms";
import { createPage } from "./fixtures";

type Sections = CommitteePage["sections"];

const linkTo = (committeePage: number) => ({
  type: "committeePage" as const,
  committeePage,
});

/** The committee page each section's link or button points to. */
function linkedPages(sections: Sections | undefined): unknown[] {
  return (sections ?? []).map((section) => {
    if (section.blockType === "imageText") return section.link?.committeePage;
    if (section.blockType === "ctaBand") return section.button?.committeePage;
    return undefined;
  });
}

const refusedOn = (path: string) => (error: unknown) =>
  error instanceof ValidationError &&
  error.data.errors.some((field) => field.path === path);

/**
 * The menu and the links in sections point only to the committee's own
 * pages. A draft drops another committee's page, because drafts skip
 * validation and the draft endpoint would show that page's title; a publish
 * with one is refused.
 */
export function committeePageLinkCases(cms: TestCms): void {
  const own = () => cms.fixtures.pages.a.published;
  const othersDraft = () => cms.fixtures.pages.b.draft ?? 0;
  const othersPublished = () => cms.fixtures.pages.b.published;

  it("a committee editor's draft site keeps only their committee's pages", async () => {
    await cms.payload.update({
      collection: "committee-sites",
      id: cms.fixtures.sites.a,
      draft: true,
      data: {
        menu: [own(), othersDraft()],
        home: {
          sections: [
            { blockType: "ctaBand", button: linkTo(othersDraft()) },
            { blockType: "imageText", link: linkTo(own()) },
          ],
        },
      },
      ...cms.as("editorA"),
    });
    const stored = await cms.payload.findByID({
      collection: "committee-sites",
      id: cms.fixtures.sites.a,
      draft: true,
      depth: 0,
      ...cms.system,
    });
    assert.deepEqual(stored.menu, [own()]);
    assert.deepEqual(linkedPages(stored.home.sections), [null, own()]);
  });

  it("a committee editor's draft page keeps only their committee's pages", async () => {
    const page = await createPage(
      cms.payload,
      null,
      { title: "Enlaces", draft: true },
      cms.as("editorA"),
    );
    await cms.payload.update({
      collection: "committee-pages",
      id: page.id,
      draft: true,
      data: {
        sections: [
          { blockType: "imageText", link: linkTo(othersDraft()) },
          { blockType: "ctaBand", button: linkTo(own()) },
        ],
      },
      ...cms.as("editorA"),
    });
    const stored = await cms.payload.findByID({
      collection: "committee-pages",
      id: page.id,
      draft: true,
      depth: 0,
      ...cms.system,
    });
    assert.deepEqual(linkedPages(stored.sections), [null, own()]);
  });

  it("a committee editor cannot publish a link to another committee's page", async () => {
    const sections = [
      { blockType: "imageText" as const, link: linkTo(othersPublished()) },
    ];
    const page = await createPage(
      cms.payload,
      null,
      { title: "Enlace ajeno" },
      cms.as("editorA"),
    );
    await assert.rejects(
      cms.payload.update({
        collection: "committee-pages",
        id: page.id,
        data: { sections, _status: "published" },
        ...cms.as("editorA"),
      }),
      refusedOn("sections.0.link.committeePage"),
    );
    await assert.rejects(
      cms.payload.update({
        collection: "committee-sites",
        id: cms.fixtures.sites.a,
        data: { home: { sections }, _status: "published" },
        ...cms.as("editorA"),
      }),
      refusedOn("home.sections.0.link.committeePage"),
    );
  });
}
