import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  countActive,
  emptyFilters,
  fromBroadcastFilters,
  parseFilters,
  parsePage,
  splitCities,
  toBroadcastFilters,
  toQuery,
  toSearchString,
} from "./filters";

describe("parseFilters", () => {
  it("reads single and repeated values", () => {
    const values = parseFilters({
      status: ["pending", "confirmed"],
      interest: "go_abroad",
      q: "  ana ",
      createdFrom: "2026-01-01",
    });
    assert.deepEqual(values.status, ["pending", "confirmed"]);
    assert.deepEqual(values.interest, ["go_abroad"]);
    assert.equal(values.q, "ana");
    assert.equal(values.createdFrom, "2026-01-01");
  });

  it("drops values the API would reject", () => {
    const values = parseFilters({
      status: ["pending", "archived"],
      locale: "fr",
      studyYear: ["3", "7"],
      createdTo: "yesterday",
    });
    assert.deepEqual(values.status, ["pending"]);
    assert.deepEqual(values.locale, []);
    assert.deepEqual(values.studyYear, ["3"]);
    assert.equal(values.createdTo, "");
  });

  it("caps text length", () => {
    assert.equal(parseFilters({ q: "a".repeat(500) }).q.length, 200);
  });
});

describe("parsePage", () => {
  it("defaults to the first page", () => {
    assert.equal(parsePage({}), 1);
    assert.equal(parsePage({ page: "0" }), 1);
    assert.equal(parsePage({ page: "abc" }), 1);
    assert.equal(parsePage({ page: "3" }), 3);
  });
});

describe("toQuery", () => {
  it("leaves out empty fields and splits cities", () => {
    assert.deepEqual(
      toQuery({
        ...emptyFilters,
        status: ["confirmed"],
        city: "Zaragoza, Huesca ,",
        degree: "  ",
        createdTo: "2026-09-01",
      }),
      {
        status: ["confirmed"],
        city: ["Zaragoza", "Huesca"],
        createdTo: "2026-09-01",
      },
    );
    assert.deepEqual(toQuery(emptyFilters), {});
  });

  it("counts active filters", () => {
    assert.equal(countActive(emptyFilters), 0);
    assert.equal(countActive({ ...emptyFilters, q: "x", locale: ["en"] }), 2);
  });
});

describe("toSearchString", () => {
  it("round-trips through the URL", () => {
    const values = {
      ...emptyFilters,
      status: ["pending" as const, "confirmed" as const],
      city: "València",
      q: "ana",
    };
    const search = toSearchString(values, { page: 2 });
    assert.equal(
      search,
      "?status=pending&status=confirmed&city=Val%C3%A8ncia&q=ana&page=2",
    );
    const params = new URLSearchParams(search);
    const parsed = parseFilters({
      status: params.getAll("status"),
      city: params.get("city") ?? undefined,
      q: params.get("q") ?? undefined,
    });
    assert.deepEqual(parsed, values);
  });

  it("is empty without filters", () => {
    assert.equal(toSearchString(emptyFilters), "");
    assert.equal(toSearchString(emptyFilters, { page: undefined }), "");
  });
});

describe("broadcast filters", () => {
  it("never carries a status", () => {
    const filters = toBroadcastFilters({
      ...emptyFilters,
      status: ["pending"],
      interest: ["company"],
    });
    assert.deepEqual(filters, { interest: ["company"] });
  });

  it("reads saved filters back into the form", () => {
    const values = fromBroadcastFilters({
      city: ["Zaragoza", "Huesca"],
      locale: ["en"],
      q: "ana",
    });
    assert.equal(values.city, "Zaragoza, Huesca");
    assert.deepEqual(values.locale, ["en"]);
    assert.deepEqual(splitCities(values.city), ["Zaragoza", "Huesca"]);
  });
});
