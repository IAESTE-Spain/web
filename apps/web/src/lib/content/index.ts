import { locales } from "@iaeste/validators/locale";

import type { ContentSource, DetailCollection, Locale } from "./types";
import { fixtureSource } from "./fixtures";

export type * from "./types";

/**
 * The content backend the site reads from. Swap this for the Payload REST
 * implementation; nothing else changes.
 */
export const content: ContentSource = fixtureSource;

interface Localizable {
  slug: string;
  slugs: Record<Locale, string>;
}

async function listFor(
  collection: DetailCollection,
  locale: Locale,
): Promise<Localizable[]> {
  switch (collection) {
    case "experiences":
      return content.listExperiences(locale);
    case "blog":
      return content.listPosts(locale);
    case "events":
      return content.listEvents(locale);
  }
}

/**
 * Finds a document by a slug from any locale and returns its slug in
 * `locale`. Used when a visitor switches language on a detail page: the URL
 * keeps the old slug, and the page redirects to the translated one.
 */
export async function findTranslatedSlug(
  collection: DetailCollection,
  locale: Locale,
  slug: string,
): Promise<string | null> {
  const docs = await listFor(collection, locale);
  const match = docs.find((doc) =>
    locales.some((other) => doc.slugs[other] === slug),
  );
  return match ? match.slugs[locale] : null;
}
