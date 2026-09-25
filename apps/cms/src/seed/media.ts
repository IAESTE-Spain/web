import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Payload, PayloadRequest } from "payload";

import type { Media } from "../payload-types";

const CREDIT = "IAESTE España";

/**
 * The web app's `public/images` holds the same generated and real photos
 * the fixture content links to (see `apps/web/public/images/SOURCES.md`).
 * The seed reuses those files instead of generating its own, so a seeded
 * CMS and the fixture content show the same pictures.
 */
const WEB_IMAGES_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../web/public/images",
);

export interface ImageSpec {
  filename: string;
  alt: string;
}

const IMAGES = {
  heroHome: {
    filename: "placeholder-hero-1.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroCta: {
    filename: "placeholder-hero-2.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroAbout: {
    filename: "placeholder-hero-3.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroStudentsOrJoin: {
    filename: "placeholder-hero-4.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroCompaniesOrUniversities: {
    filename: "placeholder-hero-5.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  cardPost: {
    filename: "placeholder-card-1.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  cardEvent: {
    filename: "placeholder-card-3.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  cardExample: {
    filename: "placeholder-card-4.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  section: {
    filename: "placeholder-section-1.jpg",
    alt: "Ilustración decorativa con el emblema de IAESTE sobre fondo azul",
  },
} satisfies Record<string, ImageSpec>;

export type ImageKey = keyof typeof IMAGES;

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/** Uploads one file from the web app's images unless it is already there. */
export async function uploadImage(
  payload: Payload,
  req: PayloadRequest,
  spec: ImageSpec,
): Promise<Media> {
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: spec.filename } },
    limit: 1,
    req,
    locale: "es",
  });
  if (existing.docs[0]) return existing.docs[0];

  const data = readFileSync(path.join(WEB_IMAGES_DIR, spec.filename));
  const ext = path.extname(spec.filename).toLowerCase();

  return payload.create({
    collection: "media",
    req,
    locale: "es",
    data: { alt: spec.alt, credit: CREDIT },
    file: {
      data,
      mimetype: MIME_TYPES[ext] ?? "image/jpeg",
      name: spec.filename,
      size: data.length,
    },
  });
}

/**
 * Uploads every seed image that is missing and returns all of them by key.
 * One at a time: operations that share a `req` share its database
 * connection, and running them in parallel makes Postgres reject the inserts.
 */
export async function seedMedia(
  payload: Payload,
  req: PayloadRequest,
): Promise<Record<ImageKey, Media>> {
  const media: Partial<Record<ImageKey, Media>> = {};
  for (const [key, spec] of Object.entries(IMAGES) as [ImageKey, ImageSpec][]) {
    media[key] = await uploadImage(payload, req, spec);
  }
  return media as Record<ImageKey, Media>;
}
