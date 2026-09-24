import { headers } from "next/headers";
import config from "@payload-config";
import { getPayload } from "payload";

import type { User } from "../payload-types";
import type { Result } from "./api/result";
import type { Permission } from "./auth";
import { authorize } from "./auth";

/**
 * The signed-in admin user for the current request, from the Payload session
 * cookie. For server actions and route handlers, which do not receive the
 * user from Payload the way admin views do.
 */
export async function currentUser(
  requestHeaders?: Headers,
): Promise<User | null> {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({
    headers: requestHeaders ?? (await headers()),
  });
  return user?.collection === "users" ? user : null;
}

/** `currentUser` plus the permission check. */
export async function requireUser(
  permission: Permission,
  requestHeaders?: Headers,
): Promise<Result<User>> {
  return authorize(await currentUser(requestHeaders), permission);
}
