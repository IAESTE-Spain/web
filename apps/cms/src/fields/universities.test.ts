import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { claimedUniversity } from "./universities";

const sevilla = {
  name: "IAESTE LC Sevilla",
  universities: [{ name: "Universidad de Sevilla", shortName: "US" }],
};

describe("claimedUniversity", () => {
  it("finds a university another committee lists, by name or short name", () => {
    const cases = [
      { name: "Universidad de Sevilla" },
      { name: "universidad de SEVILLA " },
      { name: "US" },
      { name: "Universidad hispalense", shortName: "Universidad de Sevilla" },
      { name: "Universidad hispalense", shortName: " us " },
    ];
    for (const university of cases) {
      assert.deepEqual(
        claimedUniversity(
          [{ name: "Universidad de Valencia" }, university],
          [sevilla],
        ),
        { university: university.name, committee: "IAESTE LC Sevilla" },
        university.name,
      );
    }
  });

  it("lets through universities nobody else lists", () => {
    assert.equal(
      claimedUniversity(
        [
          { name: "Universidad de Valencia", shortName: "UV" },
          { name: "Universidad de Soria", shortName: null },
        ],
        [sevilla, { name: "IAESTE LC Vacía", universities: null }],
      ),
      null,
    );
  });
});
