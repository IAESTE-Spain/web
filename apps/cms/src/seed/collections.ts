import type { Payload, PayloadRequest } from "payload";

import type { PostBlock, PostSeed } from "./data/post-seed";
import { posts } from "./data/posts";
import { translations } from "./localize";
import { seedMedia } from "./media";
import { h, p, paragraphs, richText, ul } from "./rich-text";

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

function postBody(blocks: PostBlock[]) {
  return richText(
    ...blocks.map((block) =>
      typeof block === "string"
        ? p(block)
        : "h2" in block
          ? h("h2", block.h2)
          : ul(block.ul),
    ),
  );
}

/** Finds a tag by its Spanish name, or creates it in every language. */
async function tagId(
  payload: Payload,
  req: PayloadRequest,
  name: PostSeed["tags"][number],
): Promise<number> {
  const existing = await payload.find({
    collection: "tags",
    where: { name: { equals: name.es } },
    limit: 1,
    req,
    locale: "es",
  });
  const found = existing.docs[0];
  if (found) return found.id;
  const created = await payload.create({
    collection: "tags",
    req,
    locale: "es",
    data: { name: name.es },
  });
  for (const locale of translations) {
    await payload.update({
      collection: "tags",
      id: created.id,
      req,
      locale,
      data: { name: name[locale] },
    });
  }
  return created.id;
}

async function seedPost(
  payload: Payload,
  req: PayloadRequest,
  post: PostSeed,
  cover: number,
) {
  if (await exists(payload, req, "posts", "title", post.title.es)) return;
  const tags: number[] = [];
  for (const tag of post.tags) tags.push(await tagId(payload, req, tag));
  const created = await payload.create({
    collection: "posts",
    req,
    locale: "es",
    data: {
      _status: "published",
      title: post.title.es,
      slug: post.slug.es,
      generateSlug: false,
      publishedAt: post.publishedAt,
      excerpt: post.excerpt.es,
      cover,
      body: postBody(post.body.es),
      tags,
    },
  });
  for (const locale of translations) {
    await payload.update({
      collection: "posts",
      id: created.id,
      req,
      locale,
      data: {
        _status: "published",
        title: post.title[locale],
        slug: post.slug[locale],
        generateSlug: false,
        excerpt: post.excerpt[locale],
        body: postBody(post.body[locale]),
      },
    });
  }
  payload.logger.info(`Seed: artículo «${post.title.es}» creado`);
}

/**
 * The blog posts, in every language, plus one entry titled «Ejemplo» for
 * events and the team, which have no real content yet. Questions and
 * experiences are seeded from `content.ts`.
 */
export async function seedExamples(payload: Payload, req: PayloadRequest) {
  const media = await seedMedia(payload, req);
  const covers = {
    cardPost: media.cardPost.id,
    cardEvent: media.cardEvent.id,
    cardExample: media.cardExample.id,
    cardOnline: media.cardPost.id,
  };

  for (const post of posts) {
    await seedPost(payload, req, post, covers[post.cover]);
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

  payload.logger.info("Seed: blog y contenido de ejemplo listos");
}
