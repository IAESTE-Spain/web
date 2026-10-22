/**
 * Internship stories from IAESTE's international site
 * (https://iaeste.org/student-testimonials), in the order it lists them,
 * newest first. Each person wrote theirs in English for that site, in three
 * parts (the work, life in the host city, what it taught them). The English
 * body is their text as published there, except for one story written in
 * Portuguese, translated for this site; the Spanish and Catalan bodies, and
 * every title, role, quote and excerpt, were written for this site from it.
 *
 * iaeste.org prints only first names and no publication date, so
 * `publishedAt` is the year of the internship, or for the few that give
 * none, the year of the story listed before them. The records live in
 * `intern-stories.json`. Every story starts with the placeholder photo; the
 * interns' own photos are kept outside this repository and added in the CMS.
 */
import type { ExperienceSeed } from "./experiences";
import { IMAGES } from "./images";
import stories from "./intern-stories.json" with { type: "json" };

export type InternStorySeed = Omit<
  ExperienceSeed,
  "committeeSlug" | "featured" | "homeUniversity"
> & {
  /** ISO 3166-1 alpha-2 code of the host country. */
  country: string;
  hostCompany?: string;
  publishedAt: string;
  /** The story on iaeste.org. */
  source: string;
};

export const internStories: InternStorySeed[] = stories.map((story) => ({
  ...story,
  photo: IMAGES.cardExample,
}));
