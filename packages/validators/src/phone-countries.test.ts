import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { phoneCountries } from "./phone-countries";

describe("phoneCountries", () => {
  it("names every country in the locale, sorted, with its prefix and an example", () => {
    const countries = phoneCountries("es");

    assert.deepEqual(
      countries.find((country) => country.code === "DE"),
      {
        code: "DE",
        callingCode: "49",
        name: "Alemania",
        englishName: "Germany",
        example: "01512 3456789",
        main: true,
      },
    );
    assert.ok(countries.length > 200);
    const uk = countries.filter((country) => country.callingCode === "44");
    assert.deepEqual(
      uk.filter((country) => country.main).map((country) => country.code),
      ["GB"],
    );
    const names = countries.map((country) => country.name);
    assert.deepEqual(
      names,
      names.toSorted((a, b) => a.localeCompare(b, "es")),
    );
  });
});
