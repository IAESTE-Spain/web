import type { Access, BaseFilter, Where } from "payload";

import {
  committeeOf,
  isAdministrator,
  isCommitteeEditor,
  isEditor,
} from "./roles";

/**
 * Access for collections local committees write to. Every such collection
 * has a `committee` field from `../fields/committee.ts`: empty means the
 * national office owns the document, otherwise that committee does.
 *
 *   national editors   everything, as in `./roles.ts`
 *   committee editors  their committee's documents, drafts included; nothing
 *                      of another committee or of the national office
 *   everyone else      whatever the collection's public access allows
 */

const owned = (committee: number | string, path = "committee"): Where => ({
  [path]: { equals: committee },
});

/** The editor's committee, when the user is a committee editor. */
const ownCommittee = (
  user: Parameters<typeof committeeOf>[0],
): number | string | null =>
  isCommitteeEditor(user) ? committeeOf(user) : null;

/** National editors as in `publicAccess`, committee editors their own. */
export const committeeScopedRead =
  (publicAccess: Access): Access =>
  (args) => {
    const committee = ownCommittee(args.req.user);
    return committee === null ? publicAccess(args) : owned(committee);
  };

/** Committee editors may create; the committee field stamps their own. */
export const committeeScopedCreate: Access = ({ req }) =>
  isEditor(req.user) || isCommitteeEditor(req.user);

export const committeeScopedUpdate: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  const committee = ownCommittee(req.user);
  return committee === null ? false : owned(committee);
};

/**
 * Editors may move documents to the trash, which Payload checks against
 * `delete` access with the trash timestamp in `data`; committee editors only
 * their own. Emptying the trash, or deleting outright, is for administrators.
 */
export const committeeScopedTrash: Access = ({ req, data }) => {
  if (isAdministrator(req.user)) return true;
  const trashing = (data as { deletedAt?: unknown } | undefined)?.deletedAt;
  if (!trashing) return false;
  if (isEditor(req.user)) return true;
  const committee = ownCommittee(req.user);
  return committee === null ? false : owned(committee);
};

/** Payload applies this to the versions table, where fields sit under `version`. */
export const committeeScopedReadVersions: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  const committee = ownCommittee(req.user);
  return committee === null ? false : owned(committee, "version.committee");
};

/**
 * For collections the public reads in full, such as media: read access cannot
 * narrow what a committee editor sees in the admin, so the list view and the
 * pickers filter to their committee instead.
 */
export const committeeBaseFilter: BaseFilter = ({ req }) => {
  const committee = ownCommittee(req.user);
  return committee === null ? null : owned(committee);
};

/** A committee document: the national office, or the committee itself. */
export const ownCommitteeDocument: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  const committee = ownCommittee(req.user);
  return committee === null ? false : { id: { equals: committee } };
};

/**
 * Committee sites: national editors read every one, the public only those
 * published, switched on and not in the trash. Pass to `committeeScopedRead`
 * so committee editors read their own.
 */
export const liveCommitteeSitesOrEditors: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  const live: Where = {
    and: [
      { _status: { equals: "published" } },
      { enabled: { equals: true } },
      { deletedAt: { exists: false } },
    ],
  };
  return live;
};

/** Hides admin entries committee editors cannot use. */
export const hiddenFromCommitteeEditors = ({
  user,
}: {
  user: Parameters<typeof committeeOf>[0];
}): boolean => isCommitteeEditor(user);
