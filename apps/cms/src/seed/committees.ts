import type { Payload, PayloadRequest } from "payload";

import type { Committee } from "../payload-types";

type CommitteeSeed = Omit<
  Committee,
  "id" | "generateSlug" | "createdAt" | "updatedAt"
>;

/**
 * Only committees whose existence is on public record. The full list comes
 * from the national office and is entered in the admin. Coordinates are the
 * main campus, to be checked by the committee.
 */
const committees: CommitteeSeed[] = [
  {
    name: "IAESTE LC Valencia",
    slug: "valencia",
    city: "Valencia",
    region: "comunidad-valenciana",
    location: { latitude: 39.4817, longitude: -0.3427 },
    universities: [
      { name: "Universitat Politècnica de València", shortName: "UPV" },
    ],
    active: true,
  },
  {
    name: "IAESTE LC Lleida",
    slug: "lleida",
    city: "Lleida",
    region: "cataluna",
    location: { latitude: 41.6079, longitude: 0.6232 },
    universities: [{ name: "Universitat de Lleida", shortName: "UdL" }],
    website: "https://iaestelleida.cat",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste.lleida/",
      },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/company/iaeste-lleida/",
      },
    ],
    active: true,
  },
];

export async function seedCommittees(payload: Payload, req: PayloadRequest) {
  for (const committee of committees) {
    const existing = await payload.find({
      collection: "committees",
      where: { city: { equals: committee.city } },
      limit: 1,
      req,
    });
    if (existing.totalDocs > 0) continue;

    await payload.create({ collection: "committees", req, data: committee });
    payload.logger.info(`Seed: comité de ${committee.city} creado`);
  }
}
