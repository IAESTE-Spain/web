import { defineRouting } from "next-intl/routing";

import { defaultLocale, locales } from "@iaeste/validators/locale";

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Every URL carries its locale (`/es/...`, `/en/...`); `/` negotiates.
  localePrefix: "always",
});
