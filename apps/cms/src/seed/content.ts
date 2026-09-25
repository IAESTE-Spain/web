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

/**
 * The testimonials from the old site, as drafts with the consent box
 * unticked. Publishing them needs each person's written permission.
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
    const committee = await payload.find({
      collection: "committees",
      where: { slug: { equals: experience.committeeSlug } },
      limit: 1,
      req,
      locale: "es",
    });

    const created = await payload.create({
      collection: "experiences",
      locale: "es",
      draft: true,
      req,
      data: {
        _status: "draft",
        consent: false,
        featured: false,
        title: experience.title.es,
        slug: experience.slug.es,
        generateSlug: false,
        studentName: experience.studentName,
        degree: experience.degree?.es,
        homeUniversity: experience.homeUniversity,
        committee: committee.docs[0]?.id,
        // Volunteering in Spain, not an internship abroad.
        country: "ES",
        quote: experience.quote.es,
        photo: photo.id,
        body: paragraphs(...experience.body.es),
      },
    });
    await payload.update({
      collection: "experiences",
      id: created.id,
      locale: "en",
      draft: true,
      req,
      data: {
        _status: "draft",
        title: experience.title.en,
        slug: experience.slug.en,
        generateSlug: false,
        degree: experience.degree?.en,
        quote: experience.quote.en,
        body: paragraphs(...experience.body.en),
      },
    });
    payload.logger.info(
      `Seed: experiencia de ${experience.studentName} creada como borrador`,
    );
  }
}
