import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { EventItem } from "./types";
import { isUpcoming, sortEvents } from "./sort";

const NOW = new Date("2026-05-10T12:00:00Z");

const event = (id: string, startsAt: string, endsAt?: string) =>
  ({ id, startsAt, ...(endsAt ? { endsAt } : {}) }) as EventItem;

describe("isUpcoming", () => {
  it("counts an event until it ends", () => {
    assert.equal(isUpcoming(event("a", "2026-05-11T09:00:00Z"), NOW), true);
    assert.equal(isUpcoming(event("b", "2026-05-09T09:00:00Z"), NOW), false);
    const underWay = event("c", "2026-05-09T09:00:00Z", "2026-05-11T18:00:00Z");
    assert.equal(isUpcoming(underWay, NOW), true);
  });
});

describe("sortEvents", () => {
  it("lists upcoming soonest first, then past newest first", () => {
    const events = [
      event("old", "2026-01-01T09:00:00Z"),
      event("later", "2026-06-01T09:00:00Z"),
      event("recent", "2026-05-01T09:00:00Z"),
      event("now", "2026-05-09T09:00:00Z", "2026-05-11T18:00:00Z"),
    ];
    assert.deepEqual(
      sortEvents(events, NOW).map((e) => e.id),
      ["now", "later", "recent", "old"],
    );
  });
});
