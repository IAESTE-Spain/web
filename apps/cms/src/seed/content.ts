import type { Payload, PayloadRequest } from "payload";

import type { CommitteeExperienceSeed } from "@iaeste/content-seed/committee-experiences";
import { committeeExperiences } from "@iaeste/content-seed/committee-experiences";
import { experiences } from "@iaeste/content-seed/experiences";
import { faqs } from "@iaeste/content-seed/faq";
import { internStories } from "@iaeste/content-seed/intern-stories";
import { paragraphs } from "@iaeste/content-seed/rich-text";

import type { Experience } from "../payload-types";
import { findCommittee } from "./committees";
import { translations } from "./localize";
import { uploadImage } from "./media";

/** Questions from the old site, in every language. */
export async function seedFaq(payload: Payload, req: PayloadRequest) {
  for (const faq of faqs) {
    const existing = await payload.find({
      collection: "faq",
      where: { question: { equals: faq.question.es } },
      locale: "es",
      limit: 1,
      req,
    });
    if (existing.totalDocs > 0) continue;

    const created = await payload.create({
      collection: "faq",
      locale: "es",
      req,
      data: {
        question: faq.question.es,
        category: faq.category,
        answer: paragraphs(...faq.answer.es),
      },
    });
    for (const locale of translations) {
      await payload.update({
        collection: "faq",
        id: created.id,
        locale,
        req,
        data: {
          question: faq.question[locale],
          answer: paragraphs(...faq.answer[locale]),
        },
      });
    }
  }
  payload.logger.info("Seed: preguntas frecuentes listas");
}

/** The old site published these in December 2024. */
const EXPERIENCES_PUBLISHED_AT = "2024-12-01T09:00:00.000Z";

/** A story as the seed writes it; `committeeSlug` is optional. */
type StorySeed = Omit<CommitteeExperienceSeed, "committeeSlug"> & {
  committeeSlug?: string;
  kind?: Experience["kind"];
  /** Host country; volunteering, or hosting an intern, is in Spain. */
  country?: string;
};

/**
 * The volunteer testimonials from the old site, the committees'
 * testimonials and the internship stories from iaeste.org, published. The
 * consent box is ticked because each person put the same text on iaeste.es,
 * on their committee's site or on iaeste.org.
 */
export async function seedExperiences(payload: Payload, req: PayloadRequest) {
  const stories: StorySeed[] = [
    ...experiences.map((experience) => ({
      ...experience,
      kind: "volunteer" as const,
      publishedAt: EXPERIENCES_PUBLISHED_AT,
      // The national office's stories, so they stay on iaeste.es.
      alsoOnNational: true,
    })),
    ...committeeExperiences,
    ...internStories.map((story) => ({ ...story, alsoOnNational: true })),
  ];
  for (const experience of stories) {
    // By slug: iaeste.org gives only first names, and several interns share one.
    const existing = await payload.find({
      collection: "experiences",
      where: { slug: { equals: experience.slug.es } },
      draft: true,
      limit: 1,
      req,
      locale: "es",
    });
    if (existing.totalDocs > 0) continue;

    const photo = await uploadImage(payload, req, experience.photo);
    const committee = experience.committeeSlug
      ? await findCommittee(payload, req, experience.committeeSlug)
      : undefined;
    if (experience.committeeSlug && !committee) continue;

    const created = await payload.create({
      collection: "experiences",
      locale: "es",
      req,
      data: {
        _status: "published",
        publishedAt: experience.publishedAt,
        consent: true,
        kind: experience.kind ?? "internship",
        featured: experience.featured ?? false,
        title: experience.title.es,
        slug: experience.slug.es,
        generateSlug: false,
        studentName: experience.studentName,
        degree: experience.degree?.es,
        role: experience.role.es,
        homeUniversity: experience.homeUniversity,
        committee: committee?.id,
        alsoOnNational: experience.alsoOnNational,
        // data.test.ts checks every code against the CMS's list.
        country: (experience.country ?? "ES") as Experience["country"],
        city: experience.city,
        hostCompany: experience.hostCompany,
        quote: experience.quote.es,
        photo: photo.id,
        body: paragraphs(...experience.body.es),
        seo: { description: experience.excerpt.es },
      },
    });
    for (const locale of translations) {
      await payload.update({
        collection: "experiences",
        id: created.id,
        locale,
        req,
        data: {
          _status: "published",
          title: experience.title[locale],
          slug: experience.slug[locale],
          generateSlug: false,
          degree: experience.degree?.[locale],
          role: experience.role[locale],
          city: experience.city,
          quote: experience.quote[locale],
          body: paragraphs(...experience.body[locale]),
          seo: { description: experience.excerpt[locale] },
        },
      });
    }
    payload.logger.info(
      `Seed: experiencia de ${experience.studentName} publicada`,
    );
  }
}
