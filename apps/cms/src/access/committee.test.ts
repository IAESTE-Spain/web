import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PayloadRequest } from "payload";

import {
  committeeBaseFilter,
  committeeScopedCreate,
  committeeScopedRead,
  committeeScopedReadVersions,
  committeeScopedTrash,
  committeeScopedUpdate,
  hiddenFromCommitteeEditors,
  ownCommitteeDocument,
} from "./committee";
import { publishedOrEditors } from "./roles";
import {
  accessArgs,
  administrator,
  administratorWithCommittee,
  committeeEditor,
  committeeEditorPopulated,
  nationalEditor,
} from "./test-support/users";

const ownCommittee = { committee: { equals: 7 } };
const trashing = { deletedAt: "2026-10-08T12:00:00.000Z" };
const editors = [administrator, administratorWithCommittee, nationalEditor];
const committeeEditors = [committeeEditor, committeeEditorPopulated];

describe("committeeScopedRead", () => {
  const read = committeeScopedRead(publishedOrEditors);

  it("gives national editors and administrators the public access result", () => {
    for (const user of editors) assert.equal(read(accessArgs(user)), true);
  });

  it("gives committee editors their committee's documents, drafts included", () => {
    for (const user of committeeEditors) {
      assert.deepEqual(read(accessArgs(user)), ownCommittee);
    }
  });

  it("gives anonymous visitors what the public reads", () => {
    assert.deepEqual(
      read(accessArgs(null)),
      publishedOrEditors(accessArgs(null)),
    );
  });
});

describe("committeeScopedCreate", () => {
  it("lets every editor create", () => {
    for (const user of [...editors, ...committeeEditors]) {
      assert.equal(committeeScopedCreate(accessArgs(user)), true);
    }
  });

  it("refuses anonymous visitors and users without a role", () => {
    assert.equal(committeeScopedCreate(accessArgs(null)), false);
    assert.equal(
      committeeScopedCreate(accessArgs({ id: 9, committee: 7 })),
      false,
    );
  });
});

describe("committeeScopedUpdate", () => {
  it("lets national editors and administrators update anything", () => {
    for (const user of editors) {
      assert.equal(committeeScopedUpdate(accessArgs(user)), true);
    }
  });

  it("limits committee editors to their committee", () => {
    for (const user of committeeEditors) {
      assert.deepEqual(committeeScopedUpdate(accessArgs(user)), ownCommittee);
    }
  });

  it("refuses anonymous visitors", () => {
    assert.equal(committeeScopedUpdate(accessArgs(null)), false);
  });
});

describe("committeeScopedTrash", () => {
  it("lets administrators delete for good", () => {
    assert.equal(committeeScopedTrash(accessArgs(administrator)), true);
    assert.equal(
      committeeScopedTrash(accessArgs(administratorWithCommittee)),
      true,
    );
  });

  it("refuses everyone else a permanent delete", () => {
    for (const user of [nationalEditor, ...committeeEditors, null]) {
      assert.equal(committeeScopedTrash(accessArgs(user)), false);
      assert.equal(committeeScopedTrash(accessArgs(user, {})), false);
      assert.equal(
        committeeScopedTrash(accessArgs(user, { deletedAt: null })),
        false,
      );
    }
  });

  it("lets national editors move anything to the trash", () => {
    assert.equal(
      committeeScopedTrash(accessArgs(nationalEditor, trashing)),
      true,
    );
  });

  it("lets committee editors trash only their committee's documents", () => {
    for (const user of committeeEditors) {
      assert.deepEqual(
        committeeScopedTrash(accessArgs(user, trashing)),
        ownCommittee,
      );
    }
  });

  it("refuses anonymous visitors", () => {
    assert.equal(committeeScopedTrash(accessArgs(null, trashing)), false);
  });
});

describe("committeeScopedReadVersions", () => {
  it("lets national editors and administrators read every version", () => {
    for (const user of editors) {
      assert.equal(committeeScopedReadVersions(accessArgs(user)), true);
    }
  });

  it("filters committee editors on the versioned committee", () => {
    for (const user of committeeEditors) {
      assert.deepEqual(committeeScopedReadVersions(accessArgs(user)), {
        "version.committee": { equals: 7 },
      });
    }
  });

  it("refuses anonymous visitors", () => {
    assert.equal(committeeScopedReadVersions(accessArgs(null)), false);
  });
});

describe("committeeBaseFilter", () => {
  const filter = (user: object | null) =>
    committeeBaseFilter({
      limit: 10,
      page: 1,
      sort: "-createdAt",
      req: { user } as unknown as PayloadRequest,
    });

  it("narrows committee editors' lists to their committee", () => {
    for (const user of committeeEditors) {
      assert.deepEqual(filter(user), ownCommittee);
    }
  });

  it("leaves everyone else's lists alone", () => {
    for (const user of [...editors, null]) assert.equal(filter(user), null);
  });
});

describe("ownCommitteeDocument", () => {
  it("lets national editors and administrators update every committee", () => {
    for (const user of editors) {
      assert.equal(ownCommitteeDocument(accessArgs(user)), true);
    }
  });

  it("limits committee editors to their own committee's document", () => {
    for (const user of committeeEditors) {
      assert.deepEqual(ownCommitteeDocument(accessArgs(user)), {
        id: { equals: 7 },
      });
    }
  });

  it("refuses anonymous visitors", () => {
    assert.equal(ownCommitteeDocument(accessArgs(null)), false);
  });
});

describe("hiddenFromCommitteeEditors", () => {
  it("hides admin entries from committee editors only", () => {
    for (const user of committeeEditors) {
      assert.equal(hiddenFromCommitteeEditors({ user }), true);
    }
    for (const user of [...editors, null]) {
      assert.equal(hiddenFromCommitteeEditors({ user }), false);
    }
  });
});
