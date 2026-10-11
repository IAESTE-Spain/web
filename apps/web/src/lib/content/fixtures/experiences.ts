import { experiences } from "@iaeste/content-seed/experiences";

import type { Experience, Locale } from "../types";
import { countryName } from "../payload/collections";
import { committeeRef } from "./committees";
import { p, rich } from "./helpers";
import { image } from "./media";

/**
 * Development fixtures: the six volunteer stories the CMS seed publishes
 * (`@iaeste/content-seed/experiences`), so the site reads identical copy
 * from either backend. They are the national office's stories, ticked for
 * iaeste.es like the CMS seed ticks them, so the ones that name a committee
 * show on both sites.
 */
export function experiencesFor(
  locale: Locale,
): (Experience & { alsoOnNational: boolean })[] {
  return experiences.map((experience, index) => ({
    alsoOnNational: true,
    id: `exp-${String(index + 1)}`,
    slug: experience.slug[locale],
    slugs: experience.slug,
    title: experience.title[locale],
    person: experience.studentName,
    role: experience.role[locale],
    degree: experience.degree?.[locale],
    homeUniversity: experience.homeUniversity,
    committeeSlug: experience.committeeSlug,
    committee: experience.committeeSlug
      ? committeeRef(experience.committeeSlug)
      : undefined,
    // Volunteering in Spain, as the CMS seed records them.
    countryCode: "ES",
    country: countryName("ES", locale),
    city: experience.city,
    featured: experience.featured ?? false,
    photo: image(experience.photo, locale),
    quote: experience.quote[locale],
    excerpt: experience.excerpt[locale],
    body: rich(...experience.body[locale].map((text) => p(text))),
    publishedAt: "2024-12-01",
    updatedAt: "2026-09-25",
  }));
}
