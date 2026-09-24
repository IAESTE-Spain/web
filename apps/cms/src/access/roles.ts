import type { Access, FieldAccess } from "payload";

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
