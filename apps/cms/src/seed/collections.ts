import type { Payload, PayloadRequest } from "payload";
import sharp from "sharp";

import { paragraphs } from "./rich-text";

const EXAMPLE_NOTE =
  "Contenido de ejemplo para desarrollo. No describe hechos reales.";

/** A plain navy placeholder image, generated so the seed needs no files. */
async function placeholderImage(payload: Payload, req: PayloadRequest) {
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: "ejemplo.jpg" } },
    limit: 1,
    req,
  });
  if (existing.docs[0]) return existing.docs[0];

  const data = await sharp({
    create: {
      width: 1600,
      height: 900,
      channels: 3,
      background: { r: 27, g: 48, b: 104 },
    },
  })
    .jpeg({ quality: 80 })
    .toBuffer();

  return payload.create({
    collection: "media",
    req,
    data: {
      alt: "Imagen de ejemplo: un rectángulo azul marino",
      credit: "Generada por el script de datos de ejemplo",
    },
    file: {
      data,
      mimetype: "image/jpeg",
      name: "ejemplo.jpg",
      size: data.length,
    },
  });
}

async function exists(
  payload: Payload,
  req: PayloadRequest,
  collection: "posts" | "experiences" | "events" | "faq" | "team",
  field: string,
  value: string,
): Promise<boolean> {
  const result = await payload.find({
    collection,
    where: { [field]: { equals: value } },
    limit: 1,
    draft: true,
    req,
  });
  return result.totalDocs > 0;
}

/**
 * A handful of entries, every one titled «Ejemplo», so each part of the site
 * has something to render in development. The experience stays a draft:
 * it is not a real person's story, so it is never marked as consented.
 */
export async function seedExamples(payload: Payload, req: PayloadRequest) {
  const image = await placeholderImage(payload, req);

  const postTitle = "Ejemplo: noticia de prueba";
  if (!(await exists(payload, req, "posts", "title", postTitle))) {
    await payload.create({
      collection: "posts",
      req,
      data: {
        _status: "published",
        title: postTitle,
        excerpt: EXAMPLE_NOTE,
        cover: image.id,
        body: paragraphs(EXAMPLE_NOTE, "Segundo párrafo de ejemplo."),
      },
    });
  }

  const experienceTitle = "Ejemplo: experiencia de prueba";
  if (!(await exists(payload, req, "experiences", "title", experienceTitle))) {
    await payload.create({
      collection: "experiences",
      req,
      draft: true,
      data: {
        _status: "draft",
        title: experienceTitle,
        studentName: "Nombre de ejemplo",
        degree: "Estudios de ejemplo",
        country: "DE",
        quote: EXAMPLE_NOTE,
        photo: image.id,
        body: paragraphs(EXAMPLE_NOTE),
      },
    });
  }

  const eventTitle = "Ejemplo: evento de prueba";
  if (!(await exists(payload, req, "events", "title", eventTitle))) {
    const startsAt = new Date();
    startsAt.setMonth(startsAt.getMonth() + 1, 15);
    startsAt.setHours(18, 0, 0, 0);
    await payload.create({
      collection: "events",
      req,
      data: {
        _status: "published",
        title: eventTitle,
        startsAt: startsAt.toISOString(),
        excerpt: EXAMPLE_NOTE,
        location: { online: true },
        body: paragraphs(EXAMPLE_NOTE),
      },
    });
  }

  const question = "Ejemplo: ¿pregunta de prueba?";
  if (!(await exists(payload, req, "faq", "question", question))) {
    await payload.create({
      collection: "faq",
      req,
      data: {
        question,
        category: "students",
        answer: paragraphs(EXAMPLE_NOTE),
      },
    });
  }

  const memberName = "Ejemplo: persona del equipo";
  if (!(await exists(payload, req, "team", "name", memberName))) {
    await payload.create({
      collection: "team",
      req,
      data: { name: memberName, role: "Cargo de ejemplo" },
    });
  }

  payload.logger.info("Seed: contenido de ejemplo listo");
}
