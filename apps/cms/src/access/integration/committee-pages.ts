import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ValidationError } from "payload";

import type { TestCms } from "./cms";
import { assertForbidden, assertNotFound, committeeOfDoc, idsOf } from "./cms";
import { createPage } from "./fixtures";

/**
 * Committee pages: the public reads published ones; a committee editor
 * works on their committee's pages only; the national office on every one.
 * A page's slug cannot be one of the site's own paths, nor one another page
 * of the same committee uses in any language.
 */
export function committeePageCases(cms: TestCms): void {
  describe("access", () => {
    accessCases(cms);
  });
  describe("slugs and sections", () => {
    validationCases(cms);
  });
}

function accessCases(cms: TestCms): void {
  const pages = () => cms.fixtures.pages;
  const committeeA = () => cms.fixtures.committees.a;
  const list = async (actor: Parameters<TestCms["as"]>[0]) => {
    const { docs } = await cms.payload.find({
      collection: "committee-pages",
      depth: 0,
      limit: 0,
      draft: true,
      ...cms.as(actor),
    });
    return docs;
  };
  const committeeStored = async (id: number) =>
    committeeOfDoc(
      await cms.payload.findByID({
        collection: "committee-pages",
        id,
        depth: 0,
        draft: true,
        ...cms.system,
      }),
    );

  it("visitors list published pages only", async () => {
    const found = idsOf(await list("anonymous"));
    assert.ok(found.includes(pages().a.published));
    assert.ok(found.includes(pages().b.published));
    assert.ok(!found.includes(pages().a.draft ?? 0));
    assert.ok(!found.includes(pages().b.draft ?? 0));
  });

  it("a committee editor lists only their committee's pages, drafts included", async () => {
    const docs = await list("editorA");
    for (const doc of docs) assert.equal(committeeOfDoc(doc), committeeA());
    const found = idsOf(docs);
    assert.ok(found.includes(pages().a.published));
    assert.ok(found.includes(pages().a.draft ?? 0));
  });

  it("a committee editor cannot read or update another committee's page", async () => {
    const other = pages().b.published;
    await assertNotFound(
      cms.payload.findByID({
        collection: "committee-pages",
        id: other,
        ...cms.as("editorA"),
      }),
    );
    await assertForbidden(
      cms.payload.update({
        collection: "committee-pages",
        id: other,
        data: { title: "Intruso" },
        ...cms.as("editorA"),
      }),
    );
  });

  it("a committee editor's pages stay theirs whatever committee they send", async () => {
    const sentB = await createPage(
      cms.payload,
      cms.fixtures.committees.b,
      { title: "Enviada a B" },
      cms.as("editorA"),
    );
    assert.equal(await committeeStored(sentB.id), committeeA());

    const own = pages().a.published;
    await cms.payload.update({
      collection: "committee-pages",
      id: own,
      data: { committee: cms.fixtures.committees.b },
      ...cms.as("editorA"),
    });
    assert.equal(await committeeStored(own), committeeA());
  });

  it("a committee editor trashes their own page but deletes nothing for good", async () => {
    const page = await createPage(
      cms.payload,
      null,
      { title: "A la papelera" },
      cms.as("editorA"),
    );
    await assertForbidden(
      cms.payload.delete({
        collection: "committee-pages",
        id: page.id,
        ...cms.as("editorA"),
      }),
    );
    const trashed = await cms.payload.update({
      collection: "committee-pages",
      id: page.id,
      data: { deletedAt: new Date().toISOString() },
      ...cms.as("editorA"),
    });
    assert.ok(trashed.deletedAt);
  });

  it("a committee editor reads only their committee's versions", async () => {
    const { docs } = await cms.payload.findVersions({
      collection: "committee-pages",
      depth: 0,
      limit: 0,
      ...cms.as("editorA"),
    });
    assert.ok(docs.length > 0);
    for (const version of docs) {
      assert.equal(committeeOfDoc(version.version), committeeA());
    }
  });

  it("national editors list every page and move one to another committee", async () => {
    const found = idsOf(await list("national"));
    for (const owner of ["a", "b"] as const) {
      assert.ok(found.includes(pages()[owner].published));
      assert.ok(found.includes(pages()[owner].draft ?? 0));
    }

    const page = await createPage(
      cms.payload,
      cms.fixtures.committees.b,
      { title: "De B a A" },
      cms.system,
    );
    await cms.payload.update({
      collection: "committee-pages",
      id: page.id,
      data: { committee: committeeA() },
      ...cms.as("national"),
    });
    assert.equal(await committeeStored(page.id), committeeA());
  });

  it("a page always belongs to a committee", async () => {
    await assert.rejects(
      createPage(
        cms.payload,
        null,
        { title: "Sin comité" },
        cms.as("national"),
      ),
      ValidationError,
    );
  });
}

const onSlug = (error: unknown) =>
  error instanceof ValidationError &&
  error.data.errors.some((field) => field.path === "slug");

function validationCases(cms: TestCms): void {
  const committeeA = () => cms.fixtures.committees.a;
  const committeeB = () => cms.fixtures.committees.b;

  it("refuses a slug the site uses for its own pages", async () => {
    await assert.rejects(
      createPage(
        cms.payload,
        committeeA(),
        { title: "Empresas", slug: "empresas" },
        cms.system,
      ),
      onSlug,
    );
  });

  it("refuses a slug another page of the committee uses in any language", async () => {
    const page = await createPage(
      cms.payload,
      committeeA(),
      { title: "Acoge en prácticas", slug: "acoge-en-practicas" },
      cms.system,
    );
    await cms.payload.update({
      collection: "committee-pages",
      id: page.id,
      locale: "en",
      data: {
        title: "Host an intern",
        slug: "host-an-intern",
        hero: { heading: "Host an intern" },
      },
      ...cms.system,
    });

    for (const slug of ["acoge-en-practicas", "host-an-intern"]) {
      await assert.rejects(
        createPage(
          cms.payload,
          committeeA(),
          { title: slug, slug },
          cms.system,
        ),
        onSlug,
        slug,
      );
    }
  });

  it("allows the same slug on another committee and on the page itself", async () => {
    const own = await createPage(
      cms.payload,
      committeeA(),
      { title: "Patrocinio", slug: "patrocinio" },
      cms.system,
    );
    await createPage(
      cms.payload,
      committeeB(),
      { title: "Patrocinio", slug: "patrocinio" },
      cms.system,
    );
    const updated = await cms.payload.update({
      collection: "committee-pages",
      id: own.id,
      locale: "ca",
      data: {
        title: "Patrocini",
        slug: "patrocinio",
        hero: { heading: "Patrocini" },
      },
      ...cms.system,
    });
    assert.equal(updated.slug, "patrocinio");
  });

  it("refuses publishing a page whose draft in another language has a slug the site uses", async () => {
    const page = await createPage(
      cms.payload,
      committeeA(),
      { title: "Prácticas de verano" },
      cms.system,
    );
    await cms.payload.update({
      collection: "committee-pages",
      id: page.id,
      locale: "en",
      draft: true,
      data: { title: "Companies", slug: "companies" },
      ...cms.as("editorA"),
    });
    await assert.rejects(
      cms.payload.update({
        collection: "committee-pages",
        id: page.id,
        locale: "es",
        data: { title: "Prácticas de verano 2027" },
        ...cms.as("editorA"),
      }),
      onSlug,
    );
  });

  it("refuses moving a page to a committee that uses one of its slugs in any language", async () => {
    await createPage(
      cms.payload,
      committeeA(),
      { title: "Patrocinadores", slug: "patrocinadores" },
      cms.system,
    );
    const moved = await createPage(
      cms.payload,
      committeeB(),
      { title: "Socios", slug: "socios" },
      cms.system,
    );
    await cms.payload.update({
      collection: "committee-pages",
      id: moved.id,
      locale: "en",
      data: {
        title: "Sponsors",
        slug: "patrocinadores",
        hero: { heading: "Sponsors" },
      },
      ...cms.system,
    });
    await assert.rejects(
      cms.payload.update({
        collection: "committee-pages",
        id: moved.id,
        locale: "es",
        data: { committee: committeeA() },
        ...cms.as("national"),
      }),
      onSlug,
    );
  });

  it("allows one interest form per page", async () => {
    await assert.rejects(
      cms.payload.create({
        collection: "committee-pages",
        data: {
          title: "Dos formularios",
          committee: committeeA(),
          hero: { heading: "Dos formularios" },
          sections: [{ blockType: "joinForm" }, { blockType: "joinForm" }],
          _status: "published",
        },
        ...cms.system,
      }),
      ValidationError,
    );
  });
}
