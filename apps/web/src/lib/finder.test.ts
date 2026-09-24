import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { Committee } from "./content/types";
import { committeeRegions, filterCommittees, finderQuery } from "./finder";

const committee = (overrides: Partial<Committee>): Committee => ({
  id: "x",
  slug: "x",
  name: "IAESTE X",
  city: "X",
  region: "R",
  universities: [],
  lat: 40,
  lng: -3,
  active: true,
  ...overrides,
});

const committees = [
  committee({
    id: "valencia",
    city: "Valencia",
    region: "Comunitat Valenciana",
    universities: ["Universitat Politècnica de València"],
  }),
  committee({
    id: "lleida",
    city: "Lleida",
    region: "Catalunya",
    universities: ["Universitat de Lleida"],
  }),
];

const ids = (list: Committee[]) => list.map((c) => c.id);

describe("filterCommittees", () => {
  it("returns everything without a query", () => {
    assert.deepEqual(ids(filterCommittees(committees, {})), [
      "valencia",
      "lleida",
    ]);
  });

  it("matches city and university, ignoring case and accents", () => {
    assert.deepEqual(ids(filterCommittees(committees, { q: "VALÈNCIA" })), [
      "valencia",
    ]);
    assert.deepEqual(
      ids(filterCommittees(committees, { q: "poli valencia" })),
      ["valencia"],
    );
    assert.deepEqual(
      ids(filterCommittees(committees, { q: "politecnica lleida" })),
      [],
    );
  });

  it("filters by region", () => {
    assert.deepEqual(
      ids(filterCommittees(committees, { region: "Catalunya" })),
      ["lleida"],
    );
  });
});

describe("finderQuery", () => {
  it("reads and trims the first value", () => {
    assert.deepEqual(finderQuery({ q: ["  Soria ", "x"], region: "" }), {
      q: "Soria",
      region: undefined,
    });
  });
});

describe("committeeRegions", () => {
  it("lists each region once, sorted", () => {
    assert.deepEqual(
      committeeRegions([...committees, ...committees.slice(1)], "es"),
      ["Catalunya", "Comunitat Valenciana"],
    );
  });
});
