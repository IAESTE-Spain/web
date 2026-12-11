import type { ExperienceSeed } from "@iaeste/content-seed/experiences";
import { experiences } from "@iaeste/content-seed/experiences";
import { internStories } from "@iaeste/content-seed/intern-stories";

import type { Experience, ExperienceKind, Locale } from "../types";
import { countryName } from "../payload/collections";
import { committeeRef } from "./committees";
import { p, rich } from "./helpers";
import { image } from "./media";

type NationalStory = ExperienceSeed & {
  kind: ExperienceKind;
  country: string;
  hostCompany?: string;
  publishedAt: string;
};

const nationalStories: NationalStory[] = [
  // Volunteering in Spain, as the CMS seed records them.
  ...experiences.map((experience) => ({
    ...experience,
    kind: "volunteer" as const,
    country: "ES",
    publishedAt: "2024-12-01",
  })),
  ...internStories.map((story) => ({
    ...story,
    kind: "internship" as const,
  })),
];

/**
 * Development fixtures: the volunteer stories and the iaeste.org internship
 * stories the CMS seed publishes (`@iaeste/content-seed/experiences` and
 * `intern-stories`), so the site reads identical copy from either backend.
 * They are the national office's stories, ticked for iaeste.es like the CMS
 * seed ticks them, so the ones that name a committee show on both sites.
 */
export function experiencesFor(
  locale: Locale,
): (Experience & { alsoOnNational: boolean })[] {
  return nationalStories.map((experience, index) => ({
    alsoOnNational: true,
    kind: experience.kind,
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
    countryCode: experience.country,
    country: countryName(experience.country, locale),
    city: experience.city,
    hostOrganisation: experience.hostCompany,
    featured: experience.featured ?? false,
    photo: image(experience.photo, locale),
    quote: experience.quote[locale],
    excerpt: experience.excerpt[locale],
    body: rich(...experience.body[locale].map((text) => p(text))),
    publishedAt: experience.publishedAt,
    updatedAt: "2026-09-25",
  }));
}
