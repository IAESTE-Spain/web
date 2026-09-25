import type { Payload, PayloadRequest } from "payload";

import { seedMedia } from "./media";
import { paragraphs } from "./rich-text";

const EXAMPLE_NOTE =
  "Contenido de ejemplo para desarrollo. No describe hechos reales.";

async function exists(
  payload: Payload,
  req: PayloadRequest,
  collection: "posts" | "events" | "team",
  field: string,
  value: string,
): Promise<boolean> {
  const result = await payload.find({
    collection,
    where: { [field]: { equals: value } },
    limit: 1,
    draft: true,
    req,
    locale: "es",
  });
  return result.totalDocs > 0;
}

/**
 * Entries titled «Ejemplo» for the parts of the site that have no real
 * content yet (news, events and the team), so each has something to render
 * in development. Questions and experiences come from the old site instead;
 * see `content.ts`.
 */
export async function seedExamples(payload: Payload, req: PayloadRequest) {
  const media = await seedMedia(payload, req);

  const postTitle = "Ejemplo: noticia de prueba";
  if (!(await exists(payload, req, "posts", "title", postTitle))) {
    await payload.create({
      collection: "posts",
      req,
      locale: "es",
      data: {
        _status: "published",
        title: postTitle,
        excerpt: EXAMPLE_NOTE,
        cover: media.cardPost.id,
        body: paragraphs(EXAMPLE_NOTE, "Segundo párrafo de ejemplo."),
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
      locale: "es",
      data: {
        _status: "published",
        title: eventTitle,
        startsAt: startsAt.toISOString(),
        excerpt: EXAMPLE_NOTE,
        location: { online: true },
        cover: media.cardEvent.id,
        body: paragraphs(EXAMPLE_NOTE),
      },
    });
  }

  const memberName = "Ejemplo: persona del equipo";
  if (!(await exists(payload, req, "team", "name", memberName))) {
    await payload.create({
      collection: "team",
      req,
      locale: "es",
      data: {
        name: memberName,
        role: "Cargo de ejemplo",
        photo: media.cardExample.id,
      },
    });
  }

  payload.logger.info("Seed: contenido de ejemplo listo");
}
