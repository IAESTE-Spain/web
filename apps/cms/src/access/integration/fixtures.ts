import type { File, Payload } from "payload";
import sharp from "sharp";

import { paragraphs } from "@iaeste/content-seed/rich-text";

import type { Actor, SessionUser } from "./cms";

/** Who owns a document: the national office, or committee A or B. */
export const owners = ["national", "a", "b"] as const;
export type Owner = (typeof owners)[number];

export const editorialSlugs = ["posts", "events", "experiences"] as const;
export type EditorialSlug = (typeof editorialSlugs)[number];
/** Collections committee editors write to, apart from media. */
export type ScopedSlug = EditorialSlug | "team";

export interface RequestOptions {
  overrideAccess: boolean;
  context: { skipRevalidation: boolean };
  user?: SessionUser;
}

interface OwnedDocs {
  published: number;
  /** Never published. Collections without drafts have none. */
  draft: number | null;
}

export interface Fixtures {
  committees: { a: number; b: number };
  users: Record<Actor, SessionUser>;
  media: Record<Owner, number>;
  docs: Record<ScopedSlug, Record<Owner, OwnedDocs>>;
  /** Each committee's site: A's is an unpublished draft, B's is live. */
  sites: { a: number; b: number };
  /** A published page and a draft for each committee. */
  pages: { a: OwnedDocs; b: OwnedDocs };
  tag: number;
}

/** A tiny PNG, enough for Payload to accept and process an upload. */
export async function imageFile(name: string): Promise<File> {
  const data = await sharp({
    create: { width: 4, height: 3, channels: 3, background: "#0b3d91" },
  })
    .png()
    .toBuffer();
  return { data, mimetype: "image/png", name, size: data.length };
}

interface NewDocument {
  title: string;
  committee: number | null;
  /** Used for the cover or photo that some collections require. */
  media: number;
  draft?: boolean;
  /** Ignored for team members, which have no such field. */
  alsoOnNational?: boolean;
}

/** Creates a complete document in `slug`, published unless `draft`. */
export async function createDocument(
  payload: Payload,
  slug: ScopedSlug,
  { title, committee, media, draft = false, alsoOnNational }: NewDocument,
  options: RequestOptions,
): Promise<{ id: number; committee?: unknown }> {
  const _status = draft ? "draft" : "published";
  switch (slug) {
    case "posts":
      return payload.create({
        collection: "posts",
        draft,
        data: {
          title,
          committee,
          alsoOnNational,
          _status,
          excerpt: "Resumen.",
          cover: media,
          body: paragraphs("Texto."),
        },
        ...options,
      });
    case "events":
      return payload.create({
        collection: "events",
        draft,
        data: {
          title,
          committee,
          alsoOnNational,
          _status,
          excerpt: "Resumen.",
          startsAt: "2026-11-05T17:00:00.000Z",
        },
        ...options,
      });
    case "experiences":
      return payload.create({
        collection: "experiences",
        draft,
        data: {
          title,
          committee,
          alsoOnNational,
          _status,
          consent: true,
          studentName: "Ana G.",
          country: "DE",
          quote: "Una cita.",
          photo: media,
        },
        ...options,
      });
    case "team":
      return payload.create({
        collection: "team",
        data: { name: title, committee, role: "Presidencia" },
        ...options,
      });
  }
}

export async function createCommittee(
  payload: Payload,
  city: string,
  options: RequestOptions,
): Promise<number> {
  const committee = await payload.create({
    collection: "committees",
    data: {
      name: `IAESTE LC ${city}`,
      city,
      slug: city.toLowerCase(),
      region: "madrid",
      location: { latitude: 40.4, longitude: -3.7 },
      universities: [{ name: `Universidad de ${city}` }],
      active: true,
    },
    ...options,
  });
  return committee.id;
}

async function createUser(
  payload: Payload,
  name: string,
  data: { role: "administrator" | "editor"; committee: number | null },
  options: RequestOptions,
): Promise<SessionUser> {
  const { id } = await payload.create({
    collection: "users",
    data: {
      ...data,
      name,
      email: `${name.toLowerCase()}@example.com`,
      password: "contrasena-de-prueba",
    },
    ...options,
  });
  // Depth 0, like the user Payload loads for a session.
  const user = await payload.findByID({
    collection: "users",
    id,
    depth: 0,
    ...options,
  });
  return { ...user, collection: "users" };
}

/** The headings a site needs before it can be published. */
export const siteHeadings = {
  home: { hero: { heading: "Inicio" } },
  about: { hero: { heading: "Quiénes somos" } },
  join: { hero: { heading: "Únete" } },
};

interface NewPage {
  title: string;
  /** Spanish slug; generated from the title when left out. */
  slug?: string;
  /** Saved as a draft, never published. */
  draft?: boolean;
}

/** Creates a page of the committee's own, published unless `draft`. */
export async function createPage(
  payload: Payload,
  committee: number | null,
  { title, slug, draft = false }: NewPage,
  options: RequestOptions,
): Promise<{ id: number; committee?: unknown }> {
  return payload.create({
    collection: "committee-pages",
    draft,
    locale: "es",
    data: {
      title,
      slug,
      // Committee editors get theirs stamped whatever is sent.
      committee: committee ?? undefined,
      hero: { heading: title },
      _status: draft ? "draft" : "published",
    },
    depth: 0,
    ...options,
  });
}

interface NewSite {
  /** Saved as a draft, never published. */
  draft?: boolean;
  enabled?: boolean;
}

/** Creates the committee's site, published unless `draft`, off unless `enabled`. */
export async function createSite(
  payload: Payload,
  committee: number,
  { draft = false, enabled = false }: NewSite,
  options: RequestOptions,
): Promise<number> {
  const site = await payload.create({
    collection: "committee-sites",
    draft,
    data: {
      ...siteHeadings,
      committee,
      enabled,
      _status: draft ? "draft" : "published",
    },
    depth: 0,
    ...options,
  });
  return site.id;
}

/**
 * Two committees, a user for every role, and for each owner an image, a team
 * member and, in each editorial collection, a published document and a
 * draft, and for each committee a site, a published page and a draft page.
 */
export async function seedFixtures(
  payload: Payload,
  options: RequestOptions,
): Promise<Fixtures> {
  const committees = {
    a: await createCommittee(payload, "Valencia", options),
    b: await createCommittee(payload, "Sevilla", options),
  };
  const committeeOf = (owner: Owner) =>
    owner === "national" ? null : committees[owner];

  const users = {
    admin: await createUser(
      payload,
      "Admin",
      { role: "administrator", committee: null },
      options,
    ),
    national: await createUser(
      payload,
      "National",
      { role: "editor", committee: null },
      options,
    ),
    editorA: await createUser(
      payload,
      "EditorA",
      { role: "editor", committee: committees.a },
      options,
    ),
    editorB: await createUser(
      payload,
      "EditorB",
      { role: "editor", committee: committees.b },
      options,
    ),
  };

  const media = {} as Record<Owner, number>;
  for (const owner of owners) {
    const image = await payload.create({
      collection: "media",
      data: { alt: `Foto ${owner}`, committee: committeeOf(owner) },
      file: await imageFile(`${owner}.png`),
      ...options,
    });
    media[owner] = image.id;
  }

  const docs = {} as Fixtures["docs"];
  for (const slug of [...editorialSlugs, "team"] as const) {
    docs[slug] = {} as Record<Owner, OwnedDocs>;
    for (const owner of owners) {
      const base = {
        committee: committeeOf(owner),
        media: media[owner],
      };
      const published = await createDocument(
        payload,
        slug,
        { ...base, title: `${slug} ${owner} publicado` },
        options,
      );
      const draft =
        slug === "team"
          ? null
          : await createDocument(
              payload,
              slug,
              { ...base, title: `${slug} ${owner} borrador`, draft: true },
              options,
            );
      docs[slug][owner] = { published: published.id, draft: draft?.id ?? null };
    }
  }

  const tag = await payload.create({
    collection: "tags",
    data: { name: "Prácticas" },
    ...options,
  });

  const sites = {
    a: await createSite(payload, committees.a, { draft: true }, options),
    b: await createSite(payload, committees.b, { enabled: true }, options),
  };

  const pages = {} as Fixtures["pages"];
  for (const owner of ["a", "b"] as const) {
    const committee = committees[owner];
    const published = await createPage(
      payload,
      committee,
      { title: `Página ${owner} publicada` },
      options,
    );
    const draft = await createPage(
      payload,
      committee,
      { title: `Página ${owner} borrador`, draft: true },
      options,
    );
    pages[owner] = { published: published.id, draft: draft.id };
  }

  return { committees, users, media, docs, sites, pages, tag: tag.id };
}
