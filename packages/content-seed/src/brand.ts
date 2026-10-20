import type { Locale } from "@iaeste/validators/locale";

import type { ComponentsCopy } from "./brand-components";
import type { BrandCopy } from "./brand-es";
import { brandCa } from "./brand-ca";
import { componentsCopy } from "./brand-components";
import { brandEn } from "./brand-en";
import { brandEs } from "./brand-es";

export type BrandGuideCopy = BrandCopy & { components: ComponentsCopy };

/** The whole CMS global `brand` in each language. */
export const brandCopy: Record<Locale, BrandGuideCopy> = {
  es: { ...brandEs, components: componentsCopy.es },
  en: { ...brandEn, components: componentsCopy.en },
  ca: { ...brandCa, components: componentsCopy.ca },
};
