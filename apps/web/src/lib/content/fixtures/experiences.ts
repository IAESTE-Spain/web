import type { CommitteeRef, Experience, Locale } from "../types";
import { countryName } from "../payload/collections";
import { committees } from "./committees";
import { experiences } from "./experience-seed";
import { p, rich } from "./helpers";

/**
 * Development fixtures: the same six volunteer stories the CMS seed
 * publishes, so the site reads identical copy from either backend. The
 * texts live in `experience-seed.ts`, a copy of the CMS seed data.
 */
const PHOTO_CREDIT = "IAESTE España";

/** Pixel sizes of the files under `public/images/`. */
const PHOTO_SIZES: Record<string, { width: number; height: number }> = {
  "experience-irene.jpg": { width: 600, height: 507 },
  "experience-poyatos.jpg": { width: 600, height: 600 },
  "experience-javi.jpg": { width: 600, height: 600 },
  "experience-naty.jpg": { width: 375, height: 600 },
  "experience-blanca.jpg": { width: 547, height: 600 },
  "experience-xosep.jpg": { width: 600, height: 600 },
};

const ALT_PREFIX: Record<Locale, string> = {
  es: "Retrato de",
  en: "Portrait of",
  ca: "Retrat de",
};

function committeeRef(slug: string | undefined): CommitteeRef | undefined {
  const committee = committees.find((entry) => entry.slug === slug);
  return committee ? { slug: committee.slug, name: committee.name } : undefined;
}

/**
 * The national office's stories, ticked for iaeste.es like the CMS seed
 * ticks them, so the ones that name a committee show on both sites.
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
    committee: committeeRef(experience.committeeSlug),
    // Volunteering in Spain, as the CMS seed records them.
    countryCode: "ES",
    country: countryName("ES", locale),
    city: experience.city,
    featured: experience.featured ?? false,
    photo: {
      url: `/images/${experience.photo.filename}`,
      alt: `${ALT_PREFIX[locale]} ${experience.studentName}`,
      credit: PHOTO_CREDIT,
      ...(PHOTO_SIZES[experience.photo.filename] ?? {
        width: 600,
        height: 600,
      }),
    },
    quote: experience.quote[locale],
    excerpt: experience.excerpt[locale],
    body: rich(...experience.body[locale].map((text) => p(text))),
    publishedAt: "2024-12-01",
    updatedAt: "2026-09-25",
  }));
}
