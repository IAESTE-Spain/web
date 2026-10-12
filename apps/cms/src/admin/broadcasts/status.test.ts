import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { BroadcastRecord } from "@iaeste/validators/broadcast";

import { canResume } from "./status";

const base = {
  sendStartedAt: "2026-09-24T09:00:00.000Z",
  updatedAt: "2026-09-24T10:00:00.000Z",
} as BroadcastRecord;
const at = (minutes: number) =>
  new Date("2026-09-24T10:00:00.000Z").getTime() + minutes * 60_000;

describe("canResume", () => {
  it("resumes a failed send", () => {
    assert.equal(canResume({ ...base, status: "failed" }, at(0)), true);
  });

  it("waits ten minutes without progress before resuming a send that looks stuck", () => {
    const sending = { ...base, status: "sending" as const };
    assert.equal(canResume(sending, at(5)), false);
    assert.equal(canResume(sending, at(10)), true);
  });

  it("never resumes a draft or a finished send", () => {
    assert.equal(canResume({ ...base, status: "sent" }, at(60)), false);
    assert.equal(canResume({ ...base, status: "draft" }, at(60)), false);
  });
});
