import type { Payload } from "payload";

import { NO_COMMITTEE } from "@iaeste/validators/lead-admin";

import type { AdminUser } from "../auth";
import { committeeOf, isCommitteeEditor } from "../../access/roles";

/**
 * Looks up a committee's slug by id. It throws when the committee does not
 * exist, so a committee editor is never shown every lead instead.
 */
export type CommitteeSlugOf = (id: number | string) => Promise<string>;

export const committeeSlugs =
  (payload: Payload): CommitteeSlugOf =>
  async (id) =>
    (
      await payload.findByID({
        collection: "committees",
        id,
        depth: 0,
        select: { slug: true },
        overrideAccess: true,
      })
    ).slug;

/**
 * The committee whose leads `user` may see: their own committee's slug for a
 * committee editor, null for national staff, who see every lead. The API
 * trusts the CMS, so every leads view, action and export narrows its query
 * with this.
 */
export async function leadsCommittee(
  user: AdminUser,
  slugOf: CommitteeSlugOf,
): Promise<string | null> {
  const id = isCommitteeEditor(user) ? committeeOf(user) : null;
  return id === null ? null : slugOf(id);
}

/** A committee in a select: slug as the value, city as the label. */
export interface CommitteeOption {
  value: string;
  label: string;
}

/**
 * Every committee as a filter option, labelled with its city, after «Sin
 * comité». Leads keep the committee they were routed to, so inactive
 * committees are listed too.
 */
export async function committeeOptions(
  payload: Payload,
): Promise<CommitteeOption[]> {
  const { docs } = await payload.find({
    collection: "committees",
    select: { city: true, slug: true },
    sort: "city",
    depth: 0,
    pagination: false,
    overrideAccess: true,
  });
  return [
    { value: NO_COMMITTEE, label: "Sin comité" },
    ...docs.map((doc) => ({ value: doc.slug, label: doc.city })),
  ];
}

/** How the admin names a lead's committee: its city, or «Sin comité». */
export function committeeLabel(
  slug: string | null,
  options: readonly CommitteeOption[],
): string {
  const value = slug ?? NO_COMMITTEE;
  return options.find((option) => option.value === value)?.label ?? value;
}
