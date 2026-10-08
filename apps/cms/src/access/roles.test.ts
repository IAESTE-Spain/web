import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  committeeOf,
  editorsAndAdministrators,
  editorsOnlyField,
  isAdministrator,
  isCommitteeEditor,
  isEditor,
  publishedOrEditors,
  trashOrAdministrators,
  untrashedOrEditors,
} from "./roles";
import {
  accessArgs,
  administrator,
  administratorWithCommittee,
  committeeEditor,
  committeeEditorPopulated,
  nationalEditor,
} from "./test-support/users";

const published = {
  and: [{ _status: { equals: "published" } }, { deletedAt: { exists: false } }],
};

describe("committeeOf", () => {
  it("reads the committee id", () => {
    assert.equal(committeeOf(committeeEditor), 7);
    assert.equal(committeeOf({ committee: "abc" }), "abc");
  });

  it("reads a populated committee", () => {
    assert.equal(committeeOf(committeeEditorPopulated), 7);
  });

  it("is null for the national office and for anonymous visitors", () => {
    assert.equal(committeeOf(nationalEditor), null);
    assert.equal(committeeOf({ role: "editor" }), null);
    assert.equal(committeeOf(null), null);
    assert.equal(committeeOf(undefined), null);
  });
});

describe("roles", () => {
  it("administrators are editors, with or without a committee", () => {
    for (const user of [administrator, administratorWithCommittee]) {
      assert.equal(isAdministrator(user), true);
      assert.equal(isEditor(user), true);
      assert.equal(isCommitteeEditor(user), false);
    }
  });

  it("an editor without a committee is a national editor", () => {
    assert.equal(isAdministrator(nationalEditor), false);
    assert.equal(isEditor(nationalEditor), true);
    assert.equal(isCommitteeEditor(nationalEditor), false);
  });

  it("an editor with a committee is only a committee editor", () => {
    for (const user of [committeeEditor, committeeEditorPopulated]) {
      assert.equal(isAdministrator(user), false);
      assert.equal(isEditor(user), false);
      assert.equal(isCommitteeEditor(user), true);
    }
  });

  it("anonymous visitors and users without a role are nothing", () => {
    for (const user of [null, undefined, { id: 9 }, { id: 9, committee: 7 }]) {
      assert.equal(isAdministrator(user), false);
      assert.equal(isEditor(user), false);
      assert.equal(isCommitteeEditor(user), false);
    }
  });
});

describe("role access for committee editors", () => {
  const asCommittee = accessArgs(committeeEditor);
  const trashing = accessArgs(committeeEditor, { deletedAt: "2026-10-08" });

  it("fails closed wherever a collection has not opted into committees", () => {
    assert.equal(editorsAndAdministrators(asCommittee), false);
    assert.equal(trashOrAdministrators(trashing), false);
    assert.equal(editorsOnlyField(asCommittee), false);
  });

  it("reads only what the public reads", () => {
    assert.deepEqual(publishedOrEditors(asCommittee), published);
    assert.deepEqual(untrashedOrEditors(asCommittee), {
      deletedAt: { exists: false },
    });
  });

  it("national editors keep editor access", () => {
    const asNational = accessArgs(nationalEditor);
    assert.equal(editorsAndAdministrators(asNational), true);
    assert.equal(publishedOrEditors(asNational), true);
    assert.equal(editorsOnlyField(asNational), true);
    assert.equal(
      trashOrAdministrators(accessArgs(nationalEditor, { deletedAt: "x" })),
      true,
    );
  });
});
