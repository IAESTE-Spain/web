import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { TestCms } from "./cms";
import type {
  EditorialSlug,
  Owner,
  RequestOptions,
  ScopedSlug,
} from "./fixtures";
import { assertForbidden, assertNotFound, committeeOfDoc, idsOf } from "./cms";
import { createDocument, editorialSlugs, owners } from "./fixtures";

/**
 * Posts, events, experiences and team members: a committee editor works on
 * their committee's documents and cannot see or touch anyone else's.
 */
export function editorialCases(cms: TestCms): void {
  for (const slug of [...editorialSlugs, "team"] as const) {
    describe(slug, () => {
      scopedCollectionCases(cms, slug);
    });
  }
  for (const slug of editorialSlugs) {
    describe(`${slug} on iaeste.es`, () => {
      alsoOnNationalCases(cms, slug);
    });
  }
}

function scopedCollectionCases(cms: TestCms, slug: ScopedSlug): void {
  const hasDrafts = slug !== "team";
  const fixtures = () => cms.fixtures.docs[slug];
  const committeeA = () => cms.fixtures.committees.a;
  /** Every fixture document, drafts included. */
  const all = (owner: Owner) => {
    const { published, draft } = fixtures()[owner];
    return draft === null ? [published] : [published, draft];
  };
  const create = (
    title: string,
    committee: number | null,
    options: RequestOptions = cms.as("editorA"),
  ) =>
    createDocument(
      cms.payload,
      slug,
      { title, committee, media: cms.fixtures.media.a },
      options,
    );
  const committeeStored = async (id: number) =>
    committeeOfDoc(
      await cms.payload.findByID({
        collection: slug,
        id,
        depth: 0,
        draft: true,
        ...cms.system,
      }),
    );

  it("a committee editor lists only their committee's documents", async () => {
    const { docs } = await cms.payload.find({
      collection: slug,
      depth: 0,
      limit: 0,
      ...cms.as("editorA"),
    });
    for (const doc of docs) assert.equal(committeeOfDoc(doc), committeeA());
    const found = idsOf(docs);
    for (const id of all("a")) assert.ok(found.includes(id), `missing ${id}`);
  });

  it("a committee editor cannot read another committee's or national documents", async () => {
    for (const id of [...all("b"), ...all("national")]) {
      await assertNotFound(
        cms.payload.findByID({
          collection: slug,
          id,
          draft: hasDrafts,
          ...cms.as("editorA"),
        }),
      );
    }
  });

  it("a committee editor reads their own documents by id", async () => {
    for (const id of all("a")) {
      const doc = await cms.payload.findByID({
        collection: slug,
        id,
        depth: 0,
        draft: hasDrafts,
        ...cms.as("editorA"),
      });
      assert.equal(doc.id, id);
    }
  });

  it("national editors list everything, drafts included", async () => {
    const { docs } = await cms.payload.find({
      collection: slug,
      depth: 0,
      limit: 0,
      ...cms.as("national"),
    });
    const found = idsOf(docs);
    for (const owner of owners) {
      for (const id of all(owner))
        assert.ok(found.includes(id), `missing ${id}`);
    }
  });

  it("anonymous visitors list only published documents", async () => {
    const { docs } = await cms.payload.find({
      collection: slug,
      depth: 0,
      limit: 0,
      ...cms.as("anonymous"),
    });
    const found = idsOf(docs);
    for (const owner of owners) {
      const { published, draft } = fixtures()[owner];
      assert.ok(found.includes(published), `missing ${published}`);
      if (draft !== null) assert.ok(!found.includes(draft), `draft ${draft}`);
    }
  });

  it("a committee editor cannot update another committee's or national documents", async () => {
    for (const owner of ["b", "national"] as const) {
      const id = fixtures()[owner].published;
      await assertForbidden(
        cms.payload.update({
          collection: slug,
          id,
          data: { committee: committeeA() },
          ...cms.as("editorA"),
        }),
      );
      assert.notEqual(await committeeStored(id), committeeA());
    }
  });

  it("a committee editor's documents stay theirs whatever committee they send", async () => {
    const sentB = await create(
      `${slug} enviado a B`,
      cms.fixtures.committees.b,
    );
    const sentNone = await create(`${slug} sin comité`, null);
    assert.equal(await committeeStored(sentB.id), committeeA());
    assert.equal(await committeeStored(sentNone.id), committeeA());

    const own = fixtures().a.published;
    await cms.payload.update({
      collection: slug,
      id: own,
      data: { committee: cms.fixtures.committees.b },
      ...cms.as("editorA"),
    });
    assert.equal(await committeeStored(own), committeeA());

    await cms.payload.update({
      collection: slug,
      id: own,
      data: { committee: null },
      ...cms.as("editorA"),
    });
    assert.equal(await committeeStored(own), committeeA());
  });

  it("a committee editor trashes their own documents but deletes nothing for good", async () => {
    const doc = await create(`${slug} a la papelera`, null);
    await assertForbidden(
      cms.payload.delete({
        collection: slug,
        id: doc.id,
        ...cms.as("editorA"),
      }),
    );
    const trashed = await cms.payload.update({
      collection: slug,
      id: doc.id,
      data: { deletedAt: new Date().toISOString() },
      ...cms.as("editorA"),
    });
    assert.ok(trashed.deletedAt);
  });

  it("a committee editor cannot trash another committee's or national documents", async () => {
    for (const owner of ["b", "national"] as const) {
      const id = fixtures()[owner].published;
      await assertForbidden(
        cms.payload.update({
          collection: slug,
          id,
          data: { deletedAt: new Date().toISOString() },
          ...cms.as("editorA"),
        }),
      );
      const doc = await cms.payload.findByID({
        collection: slug,
        id,
        trash: true,
        ...cms.system,
      });
      assert.equal(doc.deletedAt ?? null, null);
    }
  });

  it("bulk actions from the list reach only the committee editor's documents", async () => {
    const own = await create(`${slug} en lote`, null);
    const others = [fixtures().b.published, fixtures().national.published];
    const where = { id: { in: [own.id, ...others] } };

    const updated = await cms.payload.update({
      collection: slug,
      where,
      data: { committee: cms.fixtures.committees.b },
      ...cms.as("editorA"),
    });
    assert.deepEqual(idsOf(updated.docs), [own.id]);

    const trashed = await cms.payload.update({
      collection: slug,
      where,
      data: { deletedAt: new Date().toISOString() },
      ...cms.as("editorA"),
    });
    assert.deepEqual(idsOf(trashed.docs), [own.id]);

    const { docs } = await cms.payload.find({
      collection: slug,
      where: { id: { in: others } },
      depth: 0,
      trash: true,
      ...cms.system,
    });
    assert.equal(docs.length, 2);
    for (const doc of docs) {
      assert.notEqual(committeeOfDoc(doc), committeeA());
      assert.equal(doc.deletedAt ?? null, null);
    }
  });

  it("national editors reassign and trash anything; only administrators delete for good", async () => {
    const doc = await create(
      `${slug} de B`,
      cms.fixtures.committees.b,
      cms.system,
    );
    await cms.payload.update({
      collection: slug,
      id: doc.id,
      data: { committee: committeeA() },
      ...cms.as("national"),
    });
    assert.equal(await committeeStored(doc.id), committeeA());

    await cms.payload.update({
      collection: slug,
      id: doc.id,
      data: { deletedAt: new Date().toISOString() },
      ...cms.as("national"),
    });
    await assertForbidden(
      cms.payload.delete({
        collection: slug,
        id: doc.id,
        trash: true,
        ...cms.as("national"),
      }),
    );
    await cms.payload.delete({
      collection: slug,
      id: doc.id,
      trash: true,
      ...cms.as("admin"),
    });
  });

  if (hasDrafts) {
    it("a committee editor reads only their committee's versions", async () => {
      const { docs } = await cms.payload.findVersions({
        collection: slug,
        depth: 0,
        limit: 0,
        ...cms.as("editorA"),
      });
      for (const version of docs) {
        assert.equal(committeeOfDoc(version.version), committeeA());
      }
      const parents = docs.map((version) => version.parent);
      for (const id of all("a"))
        assert.ok(parents.includes(id), `missing ${id}`);
    });

    it("national editors read every version", async () => {
      const { docs } = await cms.payload.findVersions({
        collection: slug,
        depth: 0,
        limit: 0,
        ...cms.as("national"),
      });
      const parents = docs.map((version) => version.parent);
      for (const owner of owners) {
        for (const id of all(owner))
          assert.ok(parents.includes(id), `missing ${id}`);
      }
    });

    it("anonymous visitors read no versions", async () => {
      await assertForbidden(
        cms.payload.findVersions({
          collection: slug,
          ...cms.as("anonymous"),
        }),
      );
    });
  }
}

function alsoOnNationalCases(cms: TestCms, slug: EditorialSlug): void {
  const stored = async (id: number) =>
    (
      await cms.payload.findByID({
        collection: slug,
        id,
        draft: true,
        ...cms.system,
      })
    ).alsoOnNational ?? false;

  it("a committee editor cannot list their document on iaeste.es", async () => {
    const doc = await createDocument(
      cms.payload,
      slug,
      {
        title: `${slug} del comité`,
        committee: null,
        media: cms.fixtures.media.a,
        draft: true,
        alsoOnNational: true,
      },
      cms.as("editorA"),
    );
    assert.equal(await stored(doc.id), false);

    await cms.payload.update({
      collection: slug,
      id: doc.id,
      draft: true,
      data: { alsoOnNational: true },
      ...cms.as("editorA"),
    });
    assert.equal(await stored(doc.id), false);
  });

  it("a national editor can", async () => {
    const id = cms.fixtures.docs[slug].a.published;
    await cms.payload.update({
      collection: slug,
      id,
      data: { alsoOnNational: true },
      ...cms.as("national"),
    });
    assert.equal(await stored(id), true);
  });
}
