import type { Role } from "../access/roles";
import type { ActionError, Result } from "./api/result";
import { isAdministrator, isEditor } from "../access/roles";
import { fail, messages, ok } from "./api/result";

/**
 * Who may do what in the leads and broadcasts views. The API trusts the CMS
 * completely, so these checks are the only thing between a signed-in user
 * and the contact list: every view, server action and route handler runs one
 * before calling the API.
 *
 *   staff          editors and administrators: read leads, export, broadcasts
 *   administrator  also erase a lead (GDPR requests)
 */
export type Permission = "staff" | "administrator";

export interface AdminUser {
  id: number | string;
  email: string;
  role?: Role | null;
}

export function authorize<U extends AdminUser>(
  user: U | null | undefined,
  permission: Permission,
): Result<U> {
  if (!user) {
    return fail<ActionError>({
      code: "unauthenticated",
      message: messages.unauthenticated,
    });
  }
  const allowed =
    permission === "administrator" ? isAdministrator(user) : isEditor(user);
  if (!allowed) {
    return fail<ActionError>({
      code: "forbidden",
      message: messages.forbidden,
    });
  }
  return ok(user);
}

export const canDeleteLeads = (user: AdminUser | null | undefined): boolean =>
  isAdministrator(user);
