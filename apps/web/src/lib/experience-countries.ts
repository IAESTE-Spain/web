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
