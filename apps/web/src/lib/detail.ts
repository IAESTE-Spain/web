import { notFound } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";

import type { DetailCollection } from "@/lib/content";
import { permanentRedirect } from "@/i18n/navigation";
import { findTranslatedSlug } from "@/lib/content";

const ROUTES = {
  experiences: "/experiences/[slug]",
  blog: "/blog/[slug]",
  events: "/events/[slug]",
} as const;

/**
 * Loads a detail document. When the slug belongs to another locale (the
 * language switcher keeps the slug), redirects to the translated URL; when
 * nothing matches, renders the 404 page.
 */
export async function loadDetail<T>(
  collection: DetailCollection,
  locale: Locale,
  slug: string,
  load: (locale: Locale, slug: string) => Promise<T | null>,
): Promise<T> {
  const doc = await load(locale, slug);
  if (doc) return doc;

  const translated = await findTranslatedSlug(collection, locale, slug);
  if (translated && translated !== slug) {
    permanentRedirect({
      href: { pathname: ROUTES[collection], params: { slug: translated } },
      locale,
    });
  }
  notFound();
}
