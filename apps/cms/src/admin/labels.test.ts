import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { confirmedPeople, people } from "./labels";

describe("people", () => {
  it("agrees with the count", () => {
    assert.equal(people(1), "1 persona");
    assert.equal(people(0), "0 personas");
    assert.equal(confirmedPeople(1), "1 persona confirmada");
    assert.equal(confirmedPeople(1200), "1200 personas confirmadas");
  });
});
