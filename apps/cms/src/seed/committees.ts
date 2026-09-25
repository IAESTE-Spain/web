import type { Payload, PayloadRequest } from "payload";

import { committees } from "./data/committees";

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

    await payload.create({
      collection: "committees",
      locale: "es",
      req,
      data: committee,
    });
    payload.logger.info(`Seed: comité de ${committee.city} creado`);
  }
}
