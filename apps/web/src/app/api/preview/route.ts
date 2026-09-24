import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { env } from "@iaeste/env/web";

import {
  PREVIEW_COOKIE,
  previewPath,
  verifyPreviewParams,
} from "@/lib/preview";

/**
 * Entry point for the CMS "Preview" button. Verifies the signed link, turns on
 * Draft Mode, remembers which document is being previewed (untitled drafts
 * have no slug, so draft reads may need the id) and opens its page.
 */
export async function GET(request: Request) {
  const search = new URL(request.url).searchParams;
  const preview = verifyPreviewParams(env.CMS_PREVIEW_SECRET, search);
  const path = preview ? previewPath(preview) : null;
  if (!preview || !path) {
    return new Response("This preview link is invalid or has expired.", {
      status: 401,
    });
  }

  (await draftMode()).enable();
  (await cookies()).set(
    PREVIEW_COOKIE,
    JSON.stringify({
      collection: preview.collection || undefined,
      global: preview.global || undefined,
      id: preview.id || undefined,
      locale: preview.locale,
    }),
    {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      path: "/",
      maxAge: 60 * 60,
    },
  );
  redirect(path);
}
