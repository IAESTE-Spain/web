import type { Payload } from "payload";

import type { User } from "../../payload-types";

/**
 * Cities and slugs of the active committees, read through the Local API with
 * the user's own access. The API matches either, ignoring case and accents.
 */
export async function activeCommitteeCities(
  payload: Payload,
  user: User,
): Promise<{ count: number; names: string[] }> {
  const { docs } = await payload.find({
    collection: "committees",
    where: { active: { equals: true } },
    select: { city: true, slug: true },
    depth: 0,
    limit: 500,
    pagination: false,
    overrideAccess: false,
    user,
  });
  const names = docs.flatMap((doc) => [doc.city, doc.slug]).filter(Boolean);
  return { count: docs.length, names: [...new Set(names)] };
}
