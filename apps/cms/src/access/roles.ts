import type { Access, FieldAccess, Where } from "payload";

/**
 * Two roles, enforced on the server for every REST, GraphQL and Local API
 * call. Hiding a control in the admin UI is not authorisation.
 *
 *   administrator  everything, including user accounts
 *   editor         content and media; their own profile only
 */
export const roles = ["administrator", "editor"] as const;
export type Role = (typeof roles)[number];

interface MaybeUser {
  role?: Role | null;
}

export const isAdministrator = (user: MaybeUser | null | undefined): boolean =>
  user?.role === "administrator";

export const isEditor = (user: MaybeUser | null | undefined): boolean =>
  user?.role === "editor" || user?.role === "administrator";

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
