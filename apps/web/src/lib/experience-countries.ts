import type { Experience, Locale } from "./content/types";

export interface ExperienceCountry {
  /** ISO 3166-1 alpha-2. */
  code: string;
  name: string;
  count: number;
}

/** The countries the stories happened in, by name, with how many each has. */
export function experienceCountries(
  experiences: Experience[],
  locale: Locale,
): ExperienceCountry[] {
  const byCode = new Map<string, ExperienceCountry>();
  for (const { countryCode, country } of experiences) {
    if (!countryCode) continue;
    const entry = byCode.get(countryCode) ?? {
      code: countryCode,
      name: country ?? countryCode,
      count: 0,
    };
    entry.count += 1;
    byCode.set(countryCode, entry);
  }
  return [...byCode.values()].sort((a, b) =>
    a.name.localeCompare(b.name, locale),
  );
}

/** The `?country=` filter, when it names one of `countries`. */
export function selectedCountry(
  param: string | string[] | undefined,
  countries: ExperienceCountry[],
): string | undefined {
  const code = (Array.isArray(param) ? param[0] : param)?.toUpperCase();
  return countries.find((country) => country.code === code)?.code;
}
