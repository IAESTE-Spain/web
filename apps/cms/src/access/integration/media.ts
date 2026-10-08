import assert from "node:assert/strict";
import { it } from "node:test";

import type { TestCms } from "./cms";
import { assertForbidden, committeeOfDoc, idsOf } from "./cms";
import { imageFile, owners } from "./fixtures";

/**
 * Images stay public and every editor can pick any of them, but a committee
 * editor only changes or trashes their committee's.
 */
export function mediaCases(cms: TestCms): void {
  const media = () => cms.fixtures.media;
  const upload = async (name: string, committee: number | null) =>
    cms.payload.create({
      collection: "media",
      data: { alt: name, committee },
      file: await imageFile(`${name}.png`),
      ...cms.as("editorA"),
    });

  it("everyone reads every image", async () => {
    for (const actor of ["anonymous", "editorA", "national"] as const) {
      const { docs } = await cms.payload.find({
        collection: "media",
        depth: 0,
        limit: 0,
        ...cms.as(actor),
      });
      const found = idsOf(docs);
      for (const owner of owners) {
        assert.ok(found.includes(media()[owner]), `${actor}: ${owner}`);
      }
    }
  });

  it("a committee editor's uploads belong to their committee", async () => {
    const image = await upload("subida-a-b", cms.fixtures.committees.b);
    assert.equal(committeeOfDoc(image), cms.fixtures.committees.a);
  });

  it("a committee editor updates their committee's images only", async () => {
    const own = await cms.payload.update({
      collection: "media",
      id: media().a,
      data: { alt: "Texto alternativo nuevo" },
      ...cms.as("editorA"),
    });
    assert.equal(own.alt, "Texto alternativo nuevo");

    for (const owner of ["b", "national"] as const) {
      await assertForbidden(
        cms.payload.update({
          collection: "media",
          id: media()[owner],
          data: { alt: "Cambiado" },
          ...cms.as("editorA"),
        }),
      );
    }
  });

  it("a committee editor trashes their committee's images only", async () => {
    const image = await upload("a-la-papelera", null);
    const trashed = await cms.payload.update({
      collection: "media",
      id: image.id,
      data: { deletedAt: new Date().toISOString() },
      ...cms.as("editorA"),
    });
    assert.ok(trashed.deletedAt);

    for (const owner of ["b", "national"] as const) {
      await assertForbidden(
        cms.payload.update({
          collection: "media",
          id: media()[owner],
          data: { deletedAt: new Date().toISOString() },
          ...cms.as("editorA"),
        }),
      );
    }
    await assertForbidden(
      cms.payload.delete({
        collection: "media",
        id: image.id,
        trash: true,
        ...cms.as("editorA"),
      }),
    );
  });
}
