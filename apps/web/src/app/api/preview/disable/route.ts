import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import { PREVIEW_COOKIE } from "@/lib/preview";

/** Leaves Draft Mode and returns to the home page: `/api/preview/disable?locale=es`. */
export async function GET(request: Request) {
  (await draftMode()).disable();
  (await cookies()).delete(PREVIEW_COOKIE);
  const locale = new URL(request.url).searchParams.get("locale");
  redirect(`/${isLocale(locale) ? locale : defaultLocale}`);
}
