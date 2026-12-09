import { getTranslations } from "next-intl/server";

import { isLocale } from "@iaeste/validators/locale";

import { ogImageResponse } from "@/lib/og/response";
import { coconSummary } from "../../content";
import { COCON_SITE } from "../../site";

/** The page's social card: `/cocon/og/es.jpg`. */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const locale = (await params).file.replace(/\.jpg$/, "");
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  const [t, { title, image }] = await Promise.all([
    getTranslations({ locale, namespace: "Layout" }),
    coconSummary(locale),
  ]);
  return ogImageResponse(request, {
    title,
    eyebrow: t("nationalSite"),
    image,
    site: COCON_SITE,
  });
}
