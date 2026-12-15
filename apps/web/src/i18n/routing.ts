import { defineRouting } from "next-intl/routing";

import { defaultLocale, locales } from "@iaeste/validators/locale";

/** Dates and times are shown as they are in Spain, wherever the server runs. */
export const timeZone = "Europe/Madrid";

/**
 * Internal route names (the folder names under `src/app/[site]/[locale]`) mapped to
 * the public, translated path in each locale. Add a route here and a folder
 * with the internal name; links always use the internal name.
 */
export const pathnames = {
  "/": "/",
  "/about": { es: "/sobre-nosotros", en: "/about", ca: "/sobre-nosaltres" },
  "/students": { es: "/estudiantes", en: "/students", ca: "/estudiants" },
  "/companies": { es: "/empresas", en: "/companies", ca: "/empreses" },
  "/universities": {
    es: "/universidades",
    en: "/universities",
    ca: "/universitats",
  },
  "/experiences": {
    es: "/experiencias",
    en: "/experiences",
    ca: "/experiencies",
  },
  "/experiences/[slug]": {
    es: "/experiencias/[slug]",
    en: "/experiences/[slug]",
    ca: "/experiencies/[slug]",
  },
  "/blog": "/blog",
  "/blog/[slug]": "/blog/[slug]",
  "/events": { es: "/eventos", en: "/events", ca: "/esdeveniments" },
  "/events/[slug]": {
    es: "/eventos/[slug]",
    en: "/events/[slug]",
    ca: "/esdeveniments/[slug]",
  },
  "/committees": { es: "/comites", en: "/committees", ca: "/comites" },
  "/get-involved": { es: "/unete", en: "/get-involved", ca: "/uneix-te" },
  "/contact": { es: "/contacto", en: "/contact", ca: "/contacte" },
  "/faq": "/faq",
  "/privacy": { es: "/privacidad", en: "/privacy", ca: "/privacitat" },
  "/cookies": { es: "/cookies", en: "/cookies", ca: "/galetes" },
  "/legal-notice": {
    es: "/aviso-legal",
    en: "/legal-notice",
    ca: "/avis-legal",
  },
  // Outcome pages for the links in lead emails; the API redirects here.
  "/confirmed": { es: "/confirmado", en: "/confirmed", ca: "/confirmat" },
  "/unsubscribed": { es: "/baja", en: "/unsubscribed", ca: "/baixa" },
  // The brand kit: design guide, post templates, logos, the logo generator,
  // certificates and profile covers.
  "/brand": { es: "/marca", en: "/brand", ca: "/marca" },
  "/brand/posts": {
    es: "/marca/publicaciones",
    en: "/brand/posts",
    ca: "/marca/publicacions",
  },
  "/brand/logos": {
    es: "/marca/logos",
    en: "/brand/logos",
    ca: "/marca/logos",
  },
  "/brand/logo-generator": {
    es: "/marca/generador-de-logos",
    en: "/brand/logo-generator",
    ca: "/marca/generador-de-logos",
  },
  "/brand/certificate": {
    es: "/marca/certificado",
    en: "/brand/certificate",
    ca: "/marca/certificat",
  },
  "/brand/covers": {
    es: "/marca/portadas",
    en: "/brand/covers",
    ca: "/marca/portades",
  },
  // A committee's own pages. Last, so every route above wins over a slug;
  // the CMS keeps their first segments out of page slugs
  // (`reservedPageSlugs` in `@iaeste/validators/routes`).
  "/[slug]": "/[slug]",
} as const;

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Spanish URLs have no prefix; `/en/...` and `/ca/...` carry theirs.
  localePrefix: "as-needed",
  // The URL alone decides the language: a Spanish link opens in Spanish in
  // any browser, so there is no choice for a cookie to remember.
  localeDetection: false,
  localeCookie: false,
  // next-intl's `Link` header reuses the current slug in every language, but
  // slugs are translated. The page metadata and the sitemap list the real URLs.
  alternateLinks: false,
  pathnames,
});

export type AppPathname = keyof typeof pathnames;

/** Routes without dynamic segments. */
export type StaticPathname = {
  [K in AppPathname]: K extends `${string}[${string}` ? never : K;
}[AppPathname];
