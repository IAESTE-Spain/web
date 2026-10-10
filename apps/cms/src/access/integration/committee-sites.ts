import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ValidationError } from "payload";

import type { TestCms } from "./cms";
import { assertForbidden, assertNotFound, committeeOfDoc, idsOf } from "./cms";
import { createCommittee, createSite, siteHeadings } from "./fixtures";

/**
 * Committee sites: the public sees a site only when it is published, switched
 * on and not in the trash; a committee editor writes the texts of their own
 * site and nothing else; the national office creates, enables and trashes.
 */
export function committeeSiteCases(cms: TestCms): void {
  describe("public reads", () => {
    publicCases(cms);
  });
  describe("committee editor", () => {
    committeeEditorCases(cms);
  });
  describe("national office", () => {
    nationalCases(cms);
  });
}

let extraCommittees = 0;

/** A committee of its own, because every committee has one site. */
async function newCommittee(cms: TestCms): Promise<number> {
  extraCommittees += 1;
  return createCommittee(cms.payload, `Prueba${extraCommittees}`, cms.system);
}

function publicCases(cms: TestCms): void {
  const listed = async () => {
    const { docs } = await cms.payload.find({
      collection: "committee-sites",
      depth: 0,
      limit: 0,
      ...cms.as("anonymous"),
    });
    return idsOf(docs);
  };

  it("visitors list a site that is published, enabled and not trashed", async () => {
    const live = await createSite(
      cms.payload,
      await newCommittee(cms),
      { enabled: true },
      cms.system,
    );
    const found = await listed();
    assert.ok(found.includes(live));
    assert.ok(found.includes(cms.fixtures.sites.b));
  });

  it("visitors do not list an unpublished site, even when enabled", async () => {
    const draft = await createSite(
      cms.payload,
      await newCommittee(cms),
      { draft: true, enabled: true },
      cms.system,
    );
    const found = await listed();
    assert.ok(!found.includes(draft));
    assert.ok(!found.includes(cms.fixtures.sites.a));
  });

  it("visitors do not list a published site that is switched off", async () => {
    const off = await createSite(
      cms.payload,
      await newCommittee(cms),
      {},
      cms.system,
    );
    assert.ok(!(await listed()).includes(off));
  });

  it("visitors do not list a trashed site", async () => {
    const trashed = await createSite(
      cms.payload,
      await newCommittee(cms),
      { enabled: true },
      cms.system,
    );
    assert.ok((await listed()).includes(trashed));
    await cms.payload.update({
      collection: "committee-sites",
      id: trashed,
      data: { deletedAt: new Date().toISOString() },
      ...cms.system,
    });
    assert.ok(!(await listed()).includes(trashed));
  });

  it("visitors cannot read a site that is not live by id", async () => {
    await assertNotFound(
      cms.payload.findByID({
        collection: "committee-sites",
        id: cms.fixtures.sites.a,
        ...cms.as("anonymous"),
      }),
    );
  });
}

function committeeEditorCases(cms: TestCms): void {
  const siteA = () => cms.fixtures.sites.a;
  const siteB = () => cms.fixtures.sites.b;
  const stored = (id: number) =>
    cms.payload.findByID({
      collection: "committee-sites",
      id,
      depth: 0,
      draft: true,
      trash: true,
      ...cms.system,
    });

  it("lists only their committee's site, drafts included", async () => {
    const { docs } = await cms.payload.find({
      collection: "committee-sites",
      depth: 0,
      limit: 0,
      draft: true,
      ...cms.as("editorA"),
    });
    assert.deepEqual(idsOf(docs), [siteA()]);
  });

  it("cannot read another committee's site by id", async () => {
    await assertNotFound(
      cms.payload.findByID({
        collection: "committee-sites",
        id: siteB(),
        ...cms.as("editorA"),
      }),
    );
  });

  it("updates the texts of their site but not enabled or committee", async () => {
    const before = await stored(siteA());
    const updated = await cms.payload.update({
      collection: "committee-sites",
      id: siteA(),
      draft: true,
      depth: 0,
      data: {
        home: { hero: { heading: "Hola, Valencia" } },
        enabled: true,
        committee: cms.fixtures.committees.b,
      },
      ...cms.as("editorA"),
    });
    assert.equal(updated.home.hero.heading, "Hola, Valencia");

    const after = await stored(siteA());
    assert.equal(after.home.hero.heading, "Hola, Valencia");
    assert.equal(after.enabled, before.enabled);
    assert.equal(after.enabled, false);
    assert.equal(committeeOfDoc(after), cms.fixtures.committees.a);
  });

  it("cannot update another committee's site", async () => {
    await assertForbidden(
      cms.payload.update({
        collection: "committee-sites",
        id: siteB(),
        draft: true,
        data: { home: { hero: { heading: "Intruso" } } },
        ...cms.as("editorA"),
      }),
    );
    const after = await stored(siteB());
    assert.notEqual(after.home.hero.heading, "Intruso");
  });

  it("cannot create a site", async () => {
    await assertForbidden(
      cms.payload.create({
        collection: "committee-sites",
        draft: true,
        data: { committee: await newCommittee(cms) },
        ...cms.as("editorA"),
      }),
    );
  });

  it("cannot trash or delete their site", async () => {
    await assertForbidden(
      cms.payload.update({
        collection: "committee-sites",
        id: siteA(),
        data: { deletedAt: new Date().toISOString() },
        ...cms.as("editorA"),
      }),
    );
    await assertForbidden(
      cms.payload.delete({
        collection: "committee-sites",
        id: siteA(),
        ...cms.as("editorA"),
      }),
    );
    assert.equal((await stored(siteA())).deletedAt ?? null, null);
  });

  it("puts their own pages in the menu, not another committee's", async () => {
    const own = cms.fixtures.pages.a.published;
    const updated = await cms.payload.update({
      collection: "committee-sites",
      id: siteA(),
      draft: true,
      depth: 0,
      data: { menu: [own] },
      ...cms.as("editorA"),
    });
    assert.deepEqual(updated.menu, [own]);

    // Validation runs on publish, which is when the menu goes live.
    await assert.rejects(
      cms.payload.update({
        collection: "committee-sites",
        id: siteA(),
        data: {
          menu: [cms.fixtures.pages.b.published],
          _status: "published",
        },
        ...cms.as("editorA"),
      }),
      (error) =>
        error instanceof ValidationError &&
        error.data.errors.some((field) => field.path === "menu"),
    );
  });

  it("reads only their site's versions", async () => {
    const { docs } = await cms.payload.findVersions({
      collection: "committee-sites",
      depth: 0,
      limit: 0,
      ...cms.as("editorA"),
    });
    assert.ok(docs.length > 0);
    for (const version of docs) {
      assert.equal(version.parent, siteA());
      assert.equal(committeeOfDoc(version.version), cms.fixtures.committees.a);
    }
  });
}

function nationalCases(cms: TestCms): void {
  it("creates a site, switches it on and trashes it", async () => {
    const committee = await newCommittee(cms);
    const site = await cms.payload.create({
      collection: "committee-sites",
      depth: 0,
      data: { ...siteHeadings, committee, _status: "published" },
      ...cms.as("national"),
    });
    assert.equal(site.enabled, false);

    const enabled = await cms.payload.update({
      collection: "committee-sites",
      id: site.id,
      depth: 0,
      data: { enabled: true },
      ...cms.as("national"),
    });
    assert.equal(enabled.enabled, true);

    const trashed = await cms.payload.update({
      collection: "committee-sites",
      id: site.id,
      depth: 0,
      data: { deletedAt: new Date().toISOString() },
      ...cms.as("national"),
    });
    assert.ok(trashed.deletedAt);
  });

  it("gives a new site the default sections, in order", async () => {
    const id = await createSite(
      cms.payload,
      await newCommittee(cms),
      {},
      cms.system,
    );
    const site = await cms.payload.findByID({
      collection: "committee-sites",
      id,
      depth: 0,
      ...cms.system,
    });
    const kinds = (sections: { blockType: string }[] | null | undefined) =>
      sections?.map((section) => section.blockType);
    assert.deepEqual(kinds(site.home.sections), [
      "figures",
      "exchange",
      "upcomingEvents",
      "experiences",
      "latestPosts",
      "ctaBand",
    ]);
    assert.deepEqual(kinds(site.about.sections), [
      "imageText",
      "team",
      "contact",
      "ctaBand",
    ]);
    assert.deepEqual(kinds(site.join.sections), ["cards", "joinForm"]);
  });

  it("is refused a second site for the same committee", async () => {
    await assert.rejects(
      cms.payload.create({
        collection: "committee-sites",
        data: {
          ...siteHeadings,
          committee: cms.fixtures.committees.a,
          _status: "published",
        },
        ...cms.as("national"),
      }),
    );
  });

  it("cannot delete a site for good, but administrators can", async () => {
    const id = await createSite(
      cms.payload,
      await newCommittee(cms),
      {},
      cms.system,
    );
    await assertForbidden(
      cms.payload.delete({
        collection: "committee-sites",
        id,
        ...cms.as("national"),
      }),
    );
    await cms.payload.delete({
      collection: "committee-sites",
      id,
      ...cms.as("admin"),
    });
    await assertNotFound(
      cms.payload.findByID({
        collection: "committee-sites",
        id,
        trash: true,
        ...cms.system,
      }),
    );
  });
}
