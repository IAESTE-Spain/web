import type { Payload, PayloadRequest } from "payload";

import type { Locale } from "@iaeste/validators/locale";

import type { CommitteeEventSeed } from "./data/committee-events";
import type { CommitteePostSeed } from "./data/committee-posts";
import type { PostBlock, PostSeed } from "./data/post-seed";
import { findCommittee } from "./committees";
import { committeeEvents } from "./data/committee-events";
import { committeePosts } from "./data/committee-posts";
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
  post: PostSeed | CommitteePostSeed,
  cover: number,
) {
  if (await exists(payload, req, "posts", "title", post.title.es)) return;
  const committee =
    "committeeSlug" in post
      ? await findCommittee(payload, req, post.committeeSlug)
      : undefined;
  if ("committeeSlug" in post && !committee) return;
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
      committee: committee?.id,
      alsoOnNational: "alsoOnNational" in post && post.alsoOnNational,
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

async function seedCommitteeEvent(
  payload: Payload,
  req: PayloadRequest,
  event: CommitteeEventSeed,
  cover: number,
) {
  if (await exists(payload, req, "events", "title", event.title.es)) return;
  const committee = await findCommittee(payload, req, event.committeeSlug);
  if (!committee) return;
  const location = (locale: Locale) => ({
    online: false,
    name: event.place[locale],
    city: event.city,
  });
  const created = await payload.create({
    collection: "events",
    req,
    locale: "es",
    data: {
      _status: "published",
      title: event.title.es,
      slug: event.slug.es,
      generateSlug: false,
      startsAt: event.startsAt,
      excerpt: event.excerpt.es,
      location: location("es"),
      committee: committee.id,
      cover,
      body: paragraphs(...event.body.es),
    },
  });
  for (const locale of translations) {
    await payload.update({
      collection: "events",
      id: created.id,
      req,
      locale,
      data: {
        _status: "published",
        title: event.title[locale],
        slug: event.slug[locale],
        generateSlug: false,
        excerpt: event.excerpt[locale],
        location: location(locale),
        body: paragraphs(...event.body[locale]),
      },
    });
  }
  payload.logger.info(`Seed: evento «${event.title.es}» creado`);
}

/**
 * The blog posts and the local committees' posts and events, in every
 * language. Questions and experiences are seeded from `content.ts`.
 */
export async function seedPosts(payload: Payload, req: PayloadRequest) {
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
  for (const post of committeePosts) {
    await seedPost(payload, req, post, media[post.photo].id);
  }
  for (const event of committeeEvents) {
    await seedCommitteeEvent(payload, req, event, media[event.photo].id);
  }
  payload.logger.info("Seed: blog y eventos de los comités listos");
}

/**
 * One entry titled «Ejemplo» for national events and the team, which have
 * no real content yet. The event is published and shows on the national
 * home page, so only a local database gets them.
 */
export async function seedExamples(payload: Payload, req: PayloadRequest) {
  const media = await seedMedia(payload, req);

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
