import { locales } from "./locale";

/**
 * First path segments the public site uses itself: its own pages in every
 * language, both the internal route names and their translations
 * (`/empresas`, `/en/companies`, `/ca/empreses`), the locales, and the old
 * iaeste.es pages it redirects. A committee's own page lives at `/<slug>` in
 * Spanish and `/<locale>/<slug>` otherwise, so its slug must not be one of
 * these.
 */
export const reservedPageSlugs: ReadonlySet<string> = new Set([
  ...locales,
  "about",
  "sobre-nosotros",
  "sobre-nosaltres",
  "students",
  "estudiantes",
  "estudiants",
  "companies",
  "empresas",
  "empreses",
  "universities",
  "universidades",
  "universitats",
  "experiences",
  "experiencias",
  "experiencies",
  "blog",
  "events",
  "eventos",
  "esdeveniments",
  "committees",
  "comites",
  "get-involved",
  "unete",
  "uneix-te",
  "contact",
  "contacto",
  "contacte",
  "faq",
  "privacy",
  "privacidad",
  "privacitat",
  "cookies",
  "galetes",
  "legal-notice",
  "aviso-legal",
  "avis-legal",
  "confirmed",
  "confirmado",
  "confirmat",
  "unsubscribed",
  "baja",
  "baixa",
  "brand",
  "marca",
  "sobre-iaeste",
  "mision-y-valores",
  "ventajas",
  "entidades-patrocinadoras",
  "unete-a-iaeste",
  "union-entre-universidades-y-extranjero",
  "politica-de-proteccion-de-datos",
]);
