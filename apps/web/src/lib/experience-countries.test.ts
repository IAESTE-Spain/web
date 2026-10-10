import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { Experience } from "./content/types";
import { experienceCountries, selectedCountry } from "./experience-countries";

const story = (countryCode?: string, country?: string) =>
  ({ countryCode, country }) as Experience;

const stories = [
  story("MT", "Malta"),
  story("DE", "Alemania"),
  story("BR", "Brasil"),
  story("DE", "Alemania"),
  story(),
];

describe("experienceCountries", () => {
  it("counts stories per country, sorted by name, skipping stories without one", () => {
    assert.deepEqual(experienceCountries(stories, "es"), [
      { code: "DE", name: "Alemania", count: 2 },
      { code: "BR", name: "Brasil", count: 1 },
      { code: "MT", name: "Malta", count: 1 },
    ]);
  });
});

describe("selectedCountry", () => {
  const countries = experienceCountries(stories, "es");

  it("accepts a listed country in either case", () => {
    assert.equal(selectedCountry("de", countries), "DE");
    assert.equal(selectedCountry(["BR", "DE"], countries), "BR");
  });

  it("ignores a country without stories, or anything else", () => {
    assert.equal(selectedCountry("FR", countries), undefined);
    assert.equal(selectedCountry("<script>", countries), undefined);
    assert.equal(selectedCountry(undefined, countries), undefined);
  });
});
