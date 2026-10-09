/**
 * Blog posts that explain how IAESTE and IAESTE Spain work, in Spanish,
 * English and Catalan. `posts.ts` joins the lists in `posts-programme.ts` and
 * `posts-network.ts`. Bodies are a list of blocks: a string is a paragraph, `{ h2 }` a
 * heading and `{ ul }` a bulleted list.
 */
export type PostBlock = string | { h2: string } | { ul: string[] };

export interface PostSeed {
  slug: { es: string; en: string; ca: string };
  title: { es: string; en: string; ca: string };
  excerpt: { es: string; en: string; ca: string };
  tags: { es: string; en: string; ca: string }[];
  /** Key of the placeholder image in `fixtures/posts.ts`. */
  cover: "cardPost" | "cardEvent" | "cardExample" | "cardOnline";
  publishedAt: string;
  body: { es: PostBlock[]; en: PostBlock[]; ca: PostBlock[] };
}

export const tags = {
  students: { es: "Estudiantes", en: "Students", ca: "Estudiants" },
  programme: { es: "Programa", en: "Programme", ca: "Programa" },
  committees: { es: "Comités", en: "Committees", ca: "Comitès" },
  companies: { es: "Empresas", en: "Companies", ca: "Empreses" },
  history: { es: "Historia", en: "History", ca: "Història" },
};
