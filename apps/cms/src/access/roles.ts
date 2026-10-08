import type { Access, FieldAccess, Where } from "payload";

/**
 * Two roles, enforced on the server for every REST, GraphQL and Local API
 * call. Hiding a control in the admin UI is not authorisation.
 *
 *   administrator     everything, including user accounts
 *   editor            content and media; their own profile only
 *
 * An editor linked to a local committee is a committee editor. They are not
 * an editor for any helper in this file: they only get what a collection
 * grants them through `./committee.ts`, on their committee's documents.
 */
export const roles = ["administrator", "editor"] as const;
export type Role = (typeof roles)[number];

type Id = number | string;

interface MaybeUser {
  id?: Id;
  role?: Role | null;
  committee?: Id | { id: Id } | null;
}

/** The committee a user works for, or null for the national office. */
export const committeeOf = (user: MaybeUser | null | undefined): Id | null => {
  const committee = user?.committee;
  if (committee === null || committee === undefined) return null;
  return typeof committee === "object" ? committee.id : committee;
};

export const isAdministrator = (user: MaybeUser | null | undefined): boolean =>
  user?.role === "administrator";

/** Administrators, and editors of the national office. */
export const isEditor = (user: MaybeUser | null | undefined): boolean =>
  isAdministrator(user) ||
  (user?.role === "editor" && committeeOf(user) === null);

/** An editor who works for a local committee. */
export const isCommitteeEditor = (
  user: MaybeUser | null | undefined,
): boolean => user?.role === "editor" && committeeOf(user) !== null;

/** Anyone, including anonymous visitors. */
export const anyone: Access = () => true;

/** Any signed-in user. */
export const authenticated: Access = ({ req }) => Boolean(req.user);

export const administratorsOnly: Access = ({ req }) =>
  isAdministrator(req.user);

export const editorsAndAdministrators: Access = ({ req }) => isEditor(req.user);

/** Administrators, or the user the document belongs to. */
export const administratorsOrSelf: Access = ({ req }) => {
  if (isAdministrator(req.user)) return true;
  if (!req.user) return false;
  return { id: { equals: req.user.id } };
};

export const administratorsOnlyField: FieldAccess = ({ req }) =>
  isAdministrator(req.user);

/** Fields only the national office may set, such as a committee's city. */
export const editorsOnlyField: FieldAccess = ({ req }) => isEditor(req.user);

/**
 * Collections with drafts: the public reads published, untrashed documents;
 * editors read everything, drafts included.
 */
export const publishedOrEditors: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  const visible: Where = {
    and: [
      { _status: { equals: "published" } },
      { deletedAt: { exists: false } },
    ],
  };
  return visible;
};

/** Collections without drafts: the public reads anything not in the trash. */
export const untrashedOrEditors: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  return { deletedAt: { exists: false } };
};

/** Globals with drafts: the public reads the published version only. */
export const publishedGlobalOrEditors: Access = ({ req }) => {
  if (isEditor(req.user)) return true;
  return { _status: { equals: "published" } };
};

/**
 * Editors may move documents to the trash, which Payload checks against
 * `delete` access with the trash timestamp in `data`. Emptying the trash, or
 * deleting outright, is for administrators.
 */
export const trashOrAdministrators: Access = ({ req, data }) => {
  if (isAdministrator(req.user)) return true;
  if (!isEditor(req.user)) return false;
  const trashing = (data as { deletedAt?: unknown } | undefined)?.deletedAt;
  return Boolean(trashing);
};
