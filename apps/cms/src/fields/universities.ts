import type { ArrayFieldValidation } from "payload";
import { array } from "payload/shared";

import { universityKeys } from "@iaeste/validators/lead-admin";

interface University {
  name?: string | null;
  shortName?: string | null;
}

interface ListingCommittee {
  name: string;
  universities?: University[] | null;
}

/**
 * The first of `universities` that one of `others` already lists, compared
 * by name and short name both ways, and the committee that lists it.
 */
export function claimedUniversity(
  universities: readonly University[],
  others: readonly ListingCommittee[],
): { university: string; committee: string } | null {
  for (const university of universities) {
    const keys = universityKeys(university);
    const owner = others.find((committee) =>
      committee.universities?.some((listed) =>
        universityKeys(listed).some((key) => keys.includes(key)),
      ),
    );
    if (owner) {
      return {
        university: university.name ?? "",
        committee: owner.name,
      };
    }
  }
  return null;
}

const isUniversity = (row: unknown): row is University =>
  typeof row === "object" && row !== null;

/**
 * Leads are routed to the one committee that lists their university, so a
 * university may only be on one committee's list. Runs on the server for
 * every save that changes the list, committee editors included.
 */
export const oneCommitteePerUniversity: ArrayFieldValidation = async (
  value,
  options,
) => {
  const base = await array(value, options);
  if (base !== true || !value?.length) return base;
  // Form state recomputes on every keystroke; the query waits for the save.
  if (options.event === "onChange") return true;

  const { docs } = await options.req.payload.find({
    collection: "committees",
    where: options.id ? { id: { not_equals: options.id } } : {},
    select: { name: true, universities: true },
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req: options.req,
  });
  const claimed = claimedUniversity(value.filter(isUniversity), docs);
  return claimed
    ? `«${claimed.university}» ya está en ${claimed.committee}. Una universidad solo puede ser de un comité, para que sus contactos lleguen a uno solo: quítala de ese comité antes de añadirla aquí.`
    : true;
};
