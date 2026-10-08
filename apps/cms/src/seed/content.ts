import type { Payload, PayloadRequest } from "payload";

import { experiences } from "./data/experiences";
import { faqs } from "./data/faq";
import { uploadImage } from "./media";
import { paragraphs } from "./rich-text";

/** Questions from the old site, in Spanish and English. */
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
    await payload.update({
      collection: "faq",
      id: created.id,
      locale: "en",
      req,
      data: {
        question: faq.question.en,
        answer: paragraphs(...faq.answer.en),
      },
    });
  }
  payload.logger.info("Seed: preguntas frecuentes listas");
}

/** The old site published these in December 2024. */
const EXPERIENCES_PUBLISHED_AT = "2024-12-01T09:00:00.000Z";

/**
 * The volunteer testimonials from the old site, published. The consent box
 * is ticked because each person put the same text and photo on iaeste.es.
 */
export async function seedExperiences(payload: Payload, req: PayloadRequest) {
  for (const experience of experiences) {
    const existing = await payload.find({
      collection: "experiences",
      where: { studentName: { equals: experience.studentName } },
      draft: true,
      limit: 1,
      req,
      locale: "es",
    });
    if (existing.totalDocs > 0) continue;

    const photo = await uploadImage(payload, req, experience.photo);
    const committee = experience.committeeSlug
      ? await payload.find({
          collection: "committees",
          where: { slug: { equals: experience.committeeSlug } },
          limit: 1,
          req,
          locale: "es",
        })
      : undefined;

    const created = await payload.create({
      collection: "experiences",
      locale: "es",
      req,
      data: {
        _status: "published",
        publishedAt: EXPERIENCES_PUBLISHED_AT,
        consent: true,
        featured: experience.featured ?? false,
        title: experience.title.es,
        slug: experience.slug.es,
        generateSlug: false,
        studentName: experience.studentName,
        degree: experience.degree?.es,
        role: experience.role.es,
        homeUniversity: experience.homeUniversity,
        committee: committee?.docs[0]?.id,
        // The national office's stories, so they stay on iaeste.es.
        alsoOnNational: true,
        // Volunteering in Spain, not an internship abroad.
        country: "ES",
        city: experience.city,
        quote: experience.quote.es,
        photo: photo.id,
        body: paragraphs(...experience.body.es),
        seo: { description: experience.excerpt.es },
      },
    });
    await payload.update({
      collection: "experiences",
      id: created.id,
      locale: "en",
      req,
      data: {
        _status: "published",
        title: experience.title.en,
        slug: experience.slug.en,
        generateSlug: false,
        degree: experience.degree?.en,
        role: experience.role.en,
        city: experience.city,
        quote: experience.quote.en,
        body: paragraphs(...experience.body.en),
        seo: { description: experience.excerpt.en },
      },
    });
    payload.logger.info(
      `Seed: experiencia de ${experience.studentName} publicada`,
    );
  }
}
