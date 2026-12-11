/**
 * Blog posts that explain how IAESTE and IAESTE Spain work, in Spanish,
 * English and Catalan. `posts.ts` joins the lists in the `posts-*.ts` files.
 * Bodies are a list of blocks: a string, or a list of strings and links, is a
 * paragraph, `{ h2 }` a heading and `{ ul }` a bulleted list.
 */
import type { ImageKey } from "./images";
import type { TextRun } from "./rich-text";
import { h, p, richText, ul } from "./rich-text";

export type PostBlock = TextRun | { h2: string } | { ul: string[] };

/** What a search result shows instead of the post's title and excerpt. */
export interface PostSeo {
  title: string;
  description: string;
}

export interface PostSeed {
  slug: { es: string; en: string; ca: string };
  title: { es: string; en: string; ca: string };
  excerpt: { es: string; en: string; ca: string };
  tags: { es: string; en: string; ca: string }[];
  cover: ImageKey;
  publishedAt: string;
  body: { es: PostBlock[]; en: PostBlock[]; ca: PostBlock[] };
  seo: { es: PostSeo; en: PostSeo; ca: PostSeo };
}

/** The form for students, where posts send whoever wants to take part. */
export const STUDENT_FORM = "/students#info";

/** A post's body as the CMS stores it. */
export function postBody(blocks: PostBlock[]) {
  return richText(
    ...blocks.map((block) => {
      if (typeof block === "string" || Array.isArray(block)) return p(block);
      return "h2" in block ? h("h2", block.h2) : ul(block.ul);
    }),
  );
}

export const tags = {
  students: { es: "Estudiantes", en: "Students", ca: "Estudiants" },
  programme: { es: "Programa", en: "Programme", ca: "Programa" },
  committees: { es: "Comités", en: "Committees", ca: "Comitès" },
  companies: { es: "Empresas", en: "Companies", ca: "Empreses" },
  history: { es: "Historia", en: "History", ca: "Història" },
};
