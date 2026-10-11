import type { PostBlock } from "@iaeste/content-seed/posts";
import { IMAGES } from "@iaeste/content-seed/images";
import { posts } from "@iaeste/content-seed/posts";

import type { Block, Locale, Post } from "../types";
import { h2, p, rich, ul } from "./helpers";
import { image } from "./media";

/**
 * Development fixtures: the blog posts the CMS seed creates
 * (`@iaeste/content-seed/posts`), so the site reads identical copy from
 * either backend.
 */
export function block(value: PostBlock): Block {
  if (typeof value === "string") return p(value);
  return "h2" in value ? h2(value.h2) : ul(...value.ul);
}

export function postsFor(locale: Locale): Post[] {
  return posts.map((post, index) => ({
    id: `post-${String(index + 1)}`,
    slug: post.slug[locale],
    slugs: post.slug,
    title: post.title[locale],
    excerpt: post.excerpt[locale],
    tags: post.tags.map((tag) => tag[locale]),
    cover: image(IMAGES[post.cover], locale),
    body: rich(...post.body[locale].map(block)),
    publishedAt: post.publishedAt,
    updatedAt: "2026-09-25",
  }));
}
