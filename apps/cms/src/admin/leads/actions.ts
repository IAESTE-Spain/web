"use server";

import type { Result } from "../api/result";
import { getAdminApi } from "../api/server";
import { currentUser } from "../session";
import { deleteLead } from "./service";

/** Erases a lead. Administrators only; `deleteLead` checks. */
export async function deleteLeadAction(id: string): Promise<Result<null>> {
  return deleteLead(getAdminApi(), await currentUser(), id);
}
