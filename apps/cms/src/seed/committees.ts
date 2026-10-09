import type { Payload, PayloadRequest } from "payload";

import type { Committee } from "../payload-types";
import { committees } from "./data/committees";
import { translations } from "./localize";

/**
 * Local committees from public sources (`data/committees.md`). Creates the
 * ones that are missing and never overwrites a committee an editor has
 * already entered for that city.
 */
export async function seedCommittees(payload: Payload, req: PayloadRequest) {
  for (const committee of committees) {
    const existing = await payload.find({
      collection: "committees",
      where: {
        or: [
          { slug: { equals: committee.slug } },
          { city: { equals: committee.city } },
        ],
      },
      limit: 1,
      req,
      locale: "es",
    });
    if (existing.totalDocs > 0) continue;

    const { translations: translated, ...data } = committee;
    const created = await payload.create({
      collection: "committees",
      locale: "es",
      req,
      data,
    });
    if (translated) {
      for (const locale of translations) {
        await payload.update({
          collection: "committees",
          id: created.id,
          locale,
          req,
          data: translated[locale],
        });
      }
    }
    payload.logger.info(`Seed: comité de ${committee.city} creado`);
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
