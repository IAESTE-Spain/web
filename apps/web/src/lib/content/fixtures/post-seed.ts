/**
 * Blog posts that explain how IAESTE and IAESTE Spain work, in Spanish and
 * English. `posts.ts` joins the lists in `posts-programme.ts` and
 * `posts-network.ts`. Bodies are a list of blocks: a string is a paragraph, `{ h2 }` a
 * heading and `{ ul }` a bulleted list.
 */
export type PostBlock = string | { h2: string } | { ul: string[] };

export interface PostSeed {
  slug: { es: string; en: string };
  title: { es: string; en: string };
  excerpt: { es: string; en: string };
  tags: { es: string; en: string }[];
  /** Key of the placeholder image in `fixtures/posts.ts`. */
  cover: "cardPost" | "cardEvent" | "cardExample" | "cardOnline";
  publishedAt: string;
  body: { es: PostBlock[]; en: PostBlock[] };
}

export const tags = {
  students: { es: "Estudiantes", en: "Students" },
  programme: { es: "Programa", en: "Programme" },
  committees: { es: "Comités", en: "Committees" },
  companies: { es: "Empresas", en: "Companies" },
  history: { es: "Historia", en: "History" },
};
