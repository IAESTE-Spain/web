import { IMAGES } from "@iaeste/content-seed/images";
import { postBody, posts } from "@iaeste/content-seed/posts";

import type { Locale, Post } from "../types";
import { lexicalToBlocks } from "../payload/lexical";
import { image } from "./media";

/**
 * Development fixtures: the blog posts the CMS seed creates
 * (`@iaeste/content-seed/posts`), so the site reads identical copy from
 * either backend.
 */
export function postsFor(locale: Locale): Post[] {
  return posts.map((post, index) => ({
    id: `post-${String(index + 1)}`,
    slug: post.slug[locale],
    slugs: post.slug,
    title: post.title[locale],
    excerpt: post.excerpt[locale],
    tags: post.tags.map((tag) => tag[locale]),
    cover: image(IMAGES[post.cover], locale),
    body: lexicalToBlocks(postBody(post.body[locale]), ""),
    seo: post.seo[locale],
    publishedAt: post.publishedAt,
    updatedAt: "2026-12-11",
  }));
}
