import type { Locale } from "@iaeste/validators/locale";
import { locales } from "@iaeste/validators/locale";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import { contentFor } from "@/lib/content";
import { localizedPath } from "@/lib/routes";

/** The page's copy, from the `cocon` global in the CMS. */
export function coconPage(locale: Locale) {
  return contentFor(NATIONAL_SITE).getStaticPage("cocon", locale);
}

/** What search engines, social cards and the markdown version say of it. */
export async function coconSummary(locale: Locale) {
  const { seo, title, lead, heroImage, updatedAt } = await coconPage(locale);
  return {
    title: seo?.title ?? title,
    description: seo?.description ?? lead,
    image: seo?.image ?? heroImage,
    updatedAt,
    alternates: Object.fromEntries(
      locales.map((other) => [other, localizedPath(other, "/")]),
    ) as Record<Locale, string>,
  };
}
