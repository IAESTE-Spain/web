import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { FieldHook, PayloadRequest } from "payload";

import {
  administrator,
  committeeEditor,
  committeeEditorPopulated,
  nationalEditor,
} from "../access/test-support/users";
import { committeeField } from "./committee";

const field = committeeField({ label: "Comité", description: "" });

function stamp(user: object | null, value: unknown): unknown {
  const [hook] = field.hooks?.beforeValidate ?? [];
  assert.ok(hook, "committeeField has no beforeValidate hook");
  const args = {
    req: { user } as unknown as PayloadRequest,
    value,
    data: { committee: value },
    siblingData: { committee: value },
    operation: "create",
  } as unknown as Parameters<FieldHook>[0];
  return hook(args);
}

function visibleTo(user: object | null): boolean {
  const condition = field.admin?.condition;
  assert.ok(condition, "committeeField has no admin condition");
  return condition(
    {},
    {},
    {
      blockData: {},
      operation: "update",
      path: ["committee"],
      user: user as PayloadRequest["user"],
    },
  );
}

describe("committeeField", () => {
  it("stamps a committee editor's own committee over whatever was sent", () => {
    for (const sent of [9, "9", null, undefined, { id: 9 }]) {
      assert.equal(stamp(committeeEditor, sent), 7);
    }
  });

  it("reads the committee from a populated user", () => {
    assert.equal(stamp(committeeEditorPopulated, 9), 7);
  });

  it("leaves the value as sent for national editors and administrators", () => {
    for (const user of [nationalEditor, administrator, null]) {
      assert.equal(stamp(user, 9), undefined);
      assert.equal(stamp(user, null), undefined);
    }
  });

  it("is hidden from committee editors", () => {
    assert.equal(visibleTo(committeeEditor), false);
    assert.equal(visibleTo(nationalEditor), true);
    assert.equal(visibleTo(administrator), true);
  });

  it("is an indexed relationship to committees", () => {
    assert.equal(field.name, "committee");
    assert.equal(field.relationTo, "committees");
    assert.equal(field.index, true);
  });
});
