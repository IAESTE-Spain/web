import type { CountryCode } from "libphonenumber-js/max";
import {
  isSupportedCountry,
  parsePhoneNumberFromString,
} from "libphonenumber-js/max";

import { defaultPhoneCountry } from "./lead-options";

export type { CountryCode };

export function isPhoneCountry(value: unknown): value is CountryCode {
  return typeof value === "string" && isSupportedCountry(value);
}

/**
 * The number in international form, e.g. `+34 612 34 56 78`, or undefined
 * when it is not a number that exists in that country's numbering plan. It
 * is read as dialled from `country` unless it starts with `+` or `00`. The
 * check is offline: nothing is sent to the number.
 */
export function internationalPhone(
  phone: string,
  country: CountryCode = defaultPhoneCountry,
): string | undefined {
  const parsed = parsePhoneNumberFromString(phone, {
    defaultCountry: country,
    extract: false,
  });
  return parsed?.isValid() ? parsed.formatInternational() : undefined;
}
