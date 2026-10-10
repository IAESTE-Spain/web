import type { Role } from "../access/roles";
import type { ActionError, Result } from "./api/result";
import { isAdministrator, isCommitteeEditor, isEditor } from "../access/roles";
import { fail, messages, ok } from "./api/result";

/**
 * Who may do what in the leads and broadcasts views. The API trusts the CMS
 * completely, so these checks are the only thing between a signed-in user
 * and the contact list: every view, server action and route handler runs one
 * before calling the API.
 *
 *   leads          staff, and committee editors for their own committee's
 *                  leads (`leads/committees.ts` narrows them): the table, a
 *                  lead's details, the export
 *   staff          editors and administrators: every lead, broadcasts
 *   administrator  also erase a lead (data-erasure requests)
 */
export type Permission = "leads" | "staff" | "administrator";

export interface AdminUser {
  id: number | string;
  email: string;
  role?: Role | null;
  committee?: number | string | { id: number | string } | null;
}

const allows: Record<Permission, (user: AdminUser) => boolean> = {
  leads: (user) => isEditor(user) || isCommitteeEditor(user),
  staff: isEditor,
  administrator: isAdministrator,
};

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
  if (!allows[permission](user)) {
    return fail<ActionError>({
      code: "forbidden",
      message: messages.forbidden,
    });
  }
  return ok(user);
}

export const canDeleteLeads = (user: AdminUser | null | undefined): boolean =>
  isAdministrator(user);
