import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, locales } from "@iaeste/validators/locale";

/** CoCon's pages besides its home, with their path segment per language. */
export const COCON_PAGES = {
  workshops: { es: "talleres", en: "workshops", ca: "tallers" },
  wellbeing: { es: "bienestar", en: "wellbeing", ca: "benestar" },
} as const satisfies Record<string, Record<Locale, string>>;

export type CoconPageKey = keyof typeof COCON_PAGES;

/** The page a segment names, in any language: the locale switcher keeps it. */
export function coconPageOf(segment: string): CoconPageKey | undefined {
  return (Object.keys(COCON_PAGES) as CoconPageKey[]).find((key) =>
    locales.some((locale) => COCON_PAGES[key][locale] === segment),
  );
}

/** The home's path: Spanish has no prefix. */
function homePath(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

export function coconPath(
  locale: Locale,
  key: CoconPageKey,
  slug?: string,
): string {
  const page = `${homePath(locale)}/${COCON_PAGES[key][locale]}`;
  return slug ? `${page}/${slug}` : page;
}

/** The page's path in every language, for hreflang alternates. */
export function coconAlternates(
  key: CoconPageKey,
  slug?: string,
): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, coconPath(locale, key, slug)]),
  ) as Record<Locale, string>;
}

/**
 * Where the navigation sends each home section: the policies and the
 * workshops to their own pages, the rest to their place on the home.
 */
export function coconSectionLinks(
  locale: Locale,
  sections: { id: string; heading?: string }[],
): { key: string; label: string; url: string }[] {
  return sections.flatMap(({ id, heading }) => {
    if (!heading) return [];
    const url =
      id === "policies"
        ? coconPath(locale, "wellbeing")
        : id === "workshops"
          ? coconPath(locale, "workshops")
          : `${homePath(locale) || "/"}#${id}`;
    return [{ key: id, label: heading, url }];
  });
}
