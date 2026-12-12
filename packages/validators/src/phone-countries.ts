import {
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
} from "libphonenumber-js/max";
import metadata from "libphonenumber-js/max/metadata";
import examples from "libphonenumber-js/mobile/examples";

import type { CountryCode } from "./phone";

export interface PhoneCountry {
  code: CountryCode;
  /** Without the plus, e.g. `34`. */
  callingCode: string;
  /** In the locale the list was made for. */
  name: string;
  /** In English too, so either finds it in a search. */
  englishName: string;
  /** A mobile number as dialled inside the country, e.g. `612 34 56 78`. */
  example: string;
  /**
   * Whether it is the main country of a prefix several share, such as the
   * United Kingdom for +44 or the United States for +1.
   */
  main: boolean;
}

/**
 * Every country and territory with its own dialling code, as Google's
 * libphonenumber knows them, named in `locale` and sorted by name. Meant for
 * the server: the metadata behind it is large.
 */
export function phoneCountries(locale: string): PhoneCountry[] {
  const names = new Intl.DisplayNames([locale], { type: "region" });
  const englishNames = new Intl.DisplayNames(["en"], { type: "region" });
  return getCountries()
    .map((code) => ({
      code,
      callingCode: getCountryCallingCode(code),
      name: names.of(code) ?? code,
      englishName: englishNames.of(code) ?? code,
      example: getExampleNumber(code, examples)?.formatNational() ?? "",
      main:
        metadata.country_calling_codes[getCountryCallingCode(code)]?.[0] ===
        code,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
}
