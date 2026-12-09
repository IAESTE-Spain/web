import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import { PREVIEW_COOKIE } from "@/lib/preview";
import { localizedPath } from "@/lib/routes";

/** Leaves Draft Mode and returns to the home page: `/api/preview/disable?locale=es`. */
export async function GET(request: Request) {
  (await draftMode()).disable();
  (await cookies()).delete(PREVIEW_COOKIE);
  const locale = new URL(request.url).searchParams.get("locale");
  redirect(localizedPath(isLocale(locale) ? locale : defaultLocale, "/"));
}
