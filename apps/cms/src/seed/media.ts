import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Payload, PayloadRequest } from "payload";

import type { ImageKey, ImageSpec } from "@iaeste/content-seed/images";
import { IMAGES } from "@iaeste/content-seed/images";

import type { Media } from "../payload-types";
import { findCommittee } from "./committees";
import { translations } from "./localize";

const CREDIT = "IAESTE España";

/** The web app's `public/images`, the files the fixture content links to. */
const WEB_IMAGES_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../web/public/images",
);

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

  const committee = spec.committeeSlug
    ? await findCommittee(payload, req, spec.committeeSlug)
    : undefined;
  if (spec.committeeSlug && !committee) {
    throw new Error(`Seed: no existe el comité «${spec.committeeSlug}»`);
  }
  const alt = typeof spec.alt === "string" ? { es: spec.alt } : spec.alt;

  const data = readFileSync(path.join(WEB_IMAGES_DIR, spec.filename));
  const ext = path.extname(spec.filename).toLowerCase();

  const created = await payload.create({
    collection: "media",
    req,
    locale: "es",
    data: {
      alt: alt.es,
      credit: spec.credit ?? CREDIT,
      committee: committee?.id,
      focalX: spec.focal?.x,
      focalY: spec.focal?.y,
    },
    file: {
      data,
      mimetype: MIME_TYPES[ext] ?? "image/jpeg",
      name: spec.filename,
      size: data.length,
    },
  });
  if (!("en" in alt)) return created;

  let updated = created;
  for (const locale of translations) {
    updated = await payload.update({
      collection: "media",
      id: created.id,
      locale,
      req,
      data: { alt: alt[locale] },
    });
  }
  return updated;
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
