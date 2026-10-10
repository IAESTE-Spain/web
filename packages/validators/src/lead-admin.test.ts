import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { leadListQuerySchema, nameKey, universityKeys } from "./lead-admin";

describe("nameKey", () => {
  it("ignores case, accents, spacing and punctuation", () => {
    assert.equal(nameKey(" València "), "valencia");
    assert.equal(nameKey("A Coruña"), "a-coruna");
    assert.equal(nameKey("San Sebastián / Donostia"), "san-sebastian-donostia");
    assert.equal(
      nameKey("Universitat de Lleida · UdL"),
      "universitat-de-lleida-udl",
    );
  });
});

describe("universityKeys", () => {
  it("keys a university by its name and short name, skipping empty ones", () => {
    assert.deepEqual(
      universityKeys({ name: "Universitat de Lleida", shortName: "UdL" }),
      ["universitat-de-lleida", "udl"],
    );
    assert.deepEqual(
      universityKeys({ name: "Universidad de Soria", shortName: " " }),
      ["universidad-de-soria"],
    );
    assert.deepEqual(universityKeys({ name: "Universidad de Soria" }), [
      "universidad-de-soria",
    ]);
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

  it("takes committee slugs and the no-committee value", () => {
    assert.deepEqual(
      leadListQuerySchema.parse({ committee: ["lleida", "none"] }).committee,
      ["lleida", "none"],
    );
    assert.equal(
      leadListQuerySchema.safeParse({ committee: "Lleida City" }).success,
      false,
    );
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
