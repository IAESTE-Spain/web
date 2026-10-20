/**
 * Internship stories from IAESTE's international site
 * (https://iaeste.org/student-testimonials), in the order it lists them,
 * newest first. Each person wrote theirs in English for that site, in three
 * parts (the work, life in the host city, what it taught them), with a
 * photo of their own. The English body is their text as published there,
 * except for one story written in Portuguese, translated for this site; the
 * Spanish and Catalan bodies, and every title, role, quote and excerpt, were
 * written for this site from it.
 *
 * iaeste.org prints only first names and no publication date, so
 * `publishedAt` is the year of the internship, or for the few that give
 * none, the year of the story listed before them. The records live in
 * `intern-stories.json` and the photos in `apps/web/public/images`
 * (`SOURCES.md` there).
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

export const internStories: InternStorySeed[] = stories.map(
  ({ photo, ...story }) => ({
    ...story,
    // The CMS requires a photo; a few stories were published without one.
    photo: photo
      ? {
          ...photo,
          credit: `${story.studentName}, iaeste.org`,
          alt: {
            es: `Foto de ${story.studentName}`,
            en: `Photo of ${story.studentName}`,
            ca: `Foto de ${story.studentName}`,
          },
        }
      : IMAGES.cardExample,
  }),
);
