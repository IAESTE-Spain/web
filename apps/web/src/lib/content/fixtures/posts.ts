import type { Block, Locale, Media, Post } from "../types";
import type { PostBlock, PostSeed } from "./post-seed";
import { h2, p, rich, ul } from "./helpers";
import { networkPosts } from "./posts-network";
import { programmePosts } from "./posts-programme";

/**
 * Development fixtures: the same blog posts the CMS seed creates, so the
 * site reads identical copy from either backend. The post texts live in
 * `posts-programme.ts` and `posts-network.ts`.
 */
const posts: PostSeed[] = [...programmePosts, ...networkPosts];

const COVERS: Record<PostSeed["cover"], string> = {
  cardPost: "/images/placeholder-card-1.jpg",
  cardOnline: "/images/placeholder-card-2.jpg",
  cardEvent: "/images/placeholder-card-3.jpg",
  cardExample: "/images/placeholder-card-4.jpg",
};

const COVER_ALT: Record<Locale, string> = {
  es: "Fondo decorativo azul marino con el emblema de IAESTE",
  en: "Decorative navy background with the IAESTE emblem",
  ca: "Fons decoratiu blau marí amb l'emblema d'IAESTE",
};

export function block(value: PostBlock): Block {
  if (typeof value === "string") return p(value);
  return "h2" in value ? h2(value.h2) : ul(...value.ul);
}

export function coverFor(key: PostSeed["cover"], locale: Locale): Media {
  return { url: COVERS[key], alt: COVER_ALT[locale], width: 1200, height: 750 };
}

export function postsFor(locale: Locale): Post[] {
  return posts.map((post, index) => ({
    id: `post-${String(index + 1)}`,
    slug: post.slug[locale],
    slugs: post.slug,
    title: post.title[locale],
    excerpt: post.excerpt[locale],
    tags: post.tags.map((tag) => tag[locale]),
    cover: coverFor(post.cover, locale),
    body: rich(...post.body[locale].map(block)),
    publishedAt: post.publishedAt,
    updatedAt: "2026-09-25",
  }));
}
