import { defineRouting } from "next-intl/routing";

import { defaultLocale, locales } from "@iaeste/validators/locale";

/**
 * Internal route names (the folder names under `src/app/[site]/[locale]`) mapped to
 * the public, translated path in each locale. Add a route here and a folder
 * with the internal name; links always use the internal name.
 */
export const pathnames = {
  "/": "/",
  "/about": { es: "/sobre-nosotros", en: "/about" },
  "/students": { es: "/estudiantes", en: "/students" },
  "/companies": { es: "/empresas", en: "/companies" },
  "/universities": { es: "/universidades", en: "/universities" },
  "/experiences": { es: "/experiencias", en: "/experiences" },
  "/experiences/[slug]": {
    es: "/experiencias/[slug]",
    en: "/experiences/[slug]",
  },
  "/blog": "/blog",
  "/blog/[slug]": "/blog/[slug]",
  "/events": { es: "/eventos", en: "/events" },
  "/events/[slug]": { es: "/eventos/[slug]", en: "/events/[slug]" },
  "/committees": { es: "/comites", en: "/committees" },
  "/get-involved": { es: "/unete", en: "/get-involved" },
  "/contact": { es: "/contacto", en: "/contact" },
  "/faq": "/faq",
  "/privacy": { es: "/privacidad", en: "/privacy" },
  // Outcome pages for the links in lead emails; the API redirects here.
  "/confirmed": { es: "/confirmado", en: "/confirmed" },
  "/unsubscribed": { es: "/baja", en: "/unsubscribed" },
} as const;

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Every URL carries its locale (`/es/...`, `/en/...`); `/` negotiates.
  localePrefix: "always",
  pathnames,
});

export type AppPathname = keyof typeof pathnames;

/** Routes without dynamic segments. */
export type StaticPathname = {
  [K in AppPathname]: K extends `${string}[${string}` ? never : K;
}[AppPathname];
