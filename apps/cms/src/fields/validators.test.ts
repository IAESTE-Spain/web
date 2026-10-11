import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { DateFieldValidation } from "payload";

import { endsAfterStart } from "./validators";

type Options = Parameters<DateFieldValidation>[1];

const startsAt = "2026-11-05T17:00:00.000Z";

const withStart = (start: unknown) =>
  ({
    name: "endsAt",
    required: false,
    siblingData: { startsAt: start },
    req: { t: (key: string) => key },
  }) as unknown as Options;

describe("endsAfterStart", () => {
  it("refuses an end before the start", async () => {
    const end = new Date("2026-11-05T16:59:00.000Z");
    const result = await endsAfterStart(end, withStart(startsAt));
    assert.match(String(result), /Termina antes de empezar/);
  });

  it("accepts an end at or after the start, or no end", () => {
    const ends = [new Date(startsAt), new Date("2026-11-05T19:00:00.000Z")];
    for (const end of [...ends, null]) {
      assert.equal(endsAfterStart(end, withStart(startsAt)), true, String(end));
    }
  });

  it("leaves a missing start to its own field", () => {
    assert.equal(
      endsAfterStart(new Date(startsAt), withStart(undefined)),
      true,
    );
  });
});
