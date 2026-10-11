import type { Payload, PayloadRequest } from "payload";

import type { CommitteeSeed } from "@iaeste/content-seed/committees";
import type { ImageSpec } from "@iaeste/content-seed/images";
import { committees } from "@iaeste/content-seed/committees";

import type { Committee } from "../payload-types";
import { translations } from "./localize";
import { uploadImage } from "./media";

type LogoVariant = keyof NonNullable<Committee["logo"]>;

/** Uploads the logo files a committee does not have yet. */
async function seedLogo(
  payload: Payload,
  req: PayloadRequest,
  committee: Committee,
  files: NonNullable<CommitteeSeed["logo"]>,
) {
  const logo = { ...committee.logo };
  const missing = (Object.entries(files) as [LogoVariant, ImageSpec][]).filter(
    ([variant]) => !logo[variant],
  );
  if (missing.length === 0) return;
  for (const [variant, spec] of missing) {
    logo[variant] = (await uploadImage(payload, req, spec)).id;
  }
  await payload.update({
    collection: "committees",
    id: committee.id,
    locale: "es",
    req,
    data: { logo },
  });
  payload.logger.info(`Seed: logo de ${committee.name} subido`);
}

/**
 * Local committees from public sources (`packages/content-seed/src/committees.md`). Creates the
 * ones that are missing and never overwrites a committee an editor has
 * already entered for that city, apart from filling in a missing logo.
 */
export async function seedCommittees(payload: Payload, req: PayloadRequest) {
  for (const committee of committees) {
    const { translations: translated, logo, ...data } = committee;
    const existing = await payload.find({
      collection: "committees",
      where: {
        or: [
          { slug: { equals: committee.slug } },
          { city: { equals: committee.city } },
        ],
      },
      depth: 0,
      limit: 1,
      req,
      locale: "es",
    });
    let stored = existing.docs[0];

    if (!stored) {
      stored = await payload.create({
        collection: "committees",
        locale: "es",
        depth: 0,
        req,
        data,
      });
      if (translated) {
        for (const locale of translations) {
          await payload.update({
            collection: "committees",
            id: stored.id,
            locale,
            req,
            data: translated[locale],
          });
        }
      }
      payload.logger.info(`Seed: comité de ${committee.city} creado`);
    }

    if (logo) await seedLogo(payload, req, stored, logo);
  }
}

export async function findCommittee(
  payload: Payload,
  req: PayloadRequest,
  slug: string,
): Promise<Committee | undefined> {
  const found = await payload.find({
    collection: "committees",
    where: { slug: { equals: slug } },
    limit: 1,
    req,
    locale: "es",
  });
  return found.docs[0];
}
