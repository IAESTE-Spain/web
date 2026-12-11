"use server";

import config from "@payload-config";
import { getPayload } from "payload";

import type { Result } from "../api/result";
import { getAdminApi } from "../api/server";
import { currentUser } from "../session";
import { committeeSlugs } from "./committees";
import { deleteLead, setJoined } from "./service";

/** Erases a lead. Administrators only; `deleteLead` checks. */
export async function deleteLeadAction(id: string): Promise<Result<null>> {
  return deleteLead(getAdminApi(), await currentUser(), id);
}

/** Marks whether a lead became a member. `setJoined` checks who may. */
export async function setJoinedAction(
  id: string,
  joined: boolean,
): Promise<Result<null>> {
  return setJoined(
    getAdminApi(),
    await currentUser(),
    id,
    joined,
    committeeSlugs(await getPayload({ config })),
  );
}
