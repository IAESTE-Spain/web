import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  cityKey,
  leadListQuerySchema,
  uncoveredCitiesQuerySchema,
} from "./lead-admin";

describe("cityKey", () => {
  it("ignores case, accents, spacing and punctuation", () => {
    assert.equal(cityKey(" València "), "valencia");
    assert.equal(cityKey("A Coruña"), "a-coruna");
    assert.equal(cityKey("San Sebastián / Donostia"), "san-sebastian-donostia");
  });
});

describe("leadListQuerySchema", () => {
  it("takes one value or several for list filters", () => {
    const one = leadListQuerySchema.parse({ status: "confirmed" });
    const many = leadListQuerySchema.parse({
      status: ["pending", "confirmed", "pending"],
    });

    assert.deepEqual(one.status, ["confirmed"]);
    assert.deepEqual(many.status, ["pending", "confirmed"]);
  });

  it("coerces and bounds pagination", () => {
    assert.deepEqual(leadListQuerySchema.parse({ page: "3", pageSize: "20" }), {
      page: 3,
      pageSize: 20,
    });
    assert.equal(
      leadListQuerySchema.safeParse({ pageSize: "500" }).success,
      false,
    );
    assert.equal(leadListQuerySchema.safeParse({ page: "0" }).success, false);
  });

  it("rejects unknown enum values and malformed dates", () => {
    assert.equal(
      leadListQuerySchema.safeParse({ status: "maybe" }).success,
      false,
    );
    assert.equal(
      leadListQuerySchema.safeParse({ createdFrom: "03/02/2026" }).success,
      false,
    );
  });
});

describe("uncoveredCitiesQuerySchema", () => {
  it("defaults to no committee cities", () => {
    assert.deepEqual(uncoveredCitiesQuerySchema.parse({}), { committee: [] });
  });
});
