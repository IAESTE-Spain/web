import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { PREVIEW_COOKIE } from "@/lib/preview";
import { safeRedirectPath } from "@/lib/secret";

/** Leaves Draft Mode and returns to the page: `/api/preview/disable?path=/es`. */
export async function GET(request: Request) {
  (await draftMode()).disable();
  (await cookies()).delete(PREVIEW_COOKIE);
  redirect(safeRedirectPath(new URL(request.url).searchParams.get("path")));
}
