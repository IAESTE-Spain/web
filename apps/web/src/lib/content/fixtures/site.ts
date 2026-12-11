import type { PageCopy } from "@iaeste/content-seed/pages-es";
import { IMAGES } from "@iaeste/content-seed/images";
import { legalCopy } from "@iaeste/content-seed/legal";
import { deepMerge } from "@iaeste/content-seed/merge";
import { pageSlots } from "@iaeste/content-seed/page-slots";
import { pagesCa } from "@iaeste/content-seed/pages-ca";
import { pagesEn } from "@iaeste/content-seed/pages-en";
import { pagesEs } from "@iaeste/content-seed/pages-es";
import { settingsCopy } from "@iaeste/content-seed/settings";

import type {
  GlobalPageKey,
  HomePage,
  Locale,
  SiteSettings,
  StaticPage,
} from "../types";
import { mapHome, mapSettings, mapStaticPage } from "../payload/globals";
import { fixtureContext, wireImage } from "./media";

/**
 * The national pages and settings as a freshly seeded CMS serves them: the
 * seed's copy and images (`@iaeste/content-seed`) through the same mappers
 * the Payload source uses.
 */
const UPDATED_AT = "2026-09-25";

const pages: Record<Locale, PageCopy> = {
  es: pagesEs,
  en: pagesEn,
  ca: pagesCa,
};

function pageGlobal<K extends keyof PageCopy>(slug: K, locale: Locale) {
  const slots = pageSlots((key) => wireImage(IMAGES[key], locale));
  return {
    ...deepMerge(pages[locale][slug], slots[slug]),
    updatedAt: UPDATED_AT,
  };
}

export function homeFor(locale: Locale): HomePage {
  return mapHome(pageGlobal("home", locale), fixtureContext(locale));
}

/** The legal texts are a draft in the seed; this is what its preview shows. */
export function staticPageFor(key: GlobalPageKey, locale: Locale): StaticPage {
  const ctx = fixtureContext(locale);
  if (key === "privacy" || key === "cookies" || key === "legal-notice") {
    return mapStaticPage(
      key,
      { ...legalCopy[locale], updatedAt: UPDATED_AT },
      ctx,
    );
  }
  const slug = key === "get-involved" ? "join" : key;
  return mapStaticPage(key, pageGlobal(slug, locale), ctx);
}

export function settingsFor(locale: Locale): SiteSettings {
  return mapSettings(
    deepMerge(settingsCopy.es, settingsCopy[locale]),
    pageGlobal("contact", locale),
    fixtureContext(locale),
  );
}
