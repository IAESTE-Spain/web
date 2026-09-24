/**
 * Permanent redirects from the previous iaeste.es (a static WordPress
 * export). Old Spanish pages lived at the root (`/estudiantes/`), English ones
 * under `/en/`, and both were also reachable as `.../index.html`.
 *
 * Imported by `next.config.ts`, so this file uses no path aliases.
 */

/** Old slug → new public path, per language. */
export const legacyPages: { old: string; es: string; en: string }[] = [
  { old: "sobre-iaeste", es: "/es/sobre-nosotros", en: "/en/about" },
  { old: "mision-y-valores", es: "/es/sobre-nosotros", en: "/en/about" },
  { old: "estudiantes", es: "/es/estudiantes", en: "/en/students" },
  { old: "ventajas", es: "/es/estudiantes", en: "/en/students" },
  { old: "experiencias", es: "/es/experiencias", en: "/en/experiences" },
  { old: "empresas", es: "/es/empresas", en: "/en/companies" },
  {
    old: "entidades-patrocinadoras",
    es: "/es/empresas",
    en: "/en/companies",
  },
  { old: "universidades", es: "/es/universidades", en: "/en/universities" },
  { old: "unete-a-iaeste", es: "/es/universidades", en: "/en/universities" },
  {
    old: "union-entre-universidades-y-extranjero",
    es: "/es/universidades",
    en: "/en/universities",
  },
  { old: "contacto", es: "/es/contacto", en: "/en/contact" },
  { old: "faq", es: "/es/faq", en: "/en/faq" },
  {
    old: "politica-de-proteccion-de-datos",
    es: "/es/privacidad",
    en: "/en/privacy",
  },
];

export interface LegacyRedirect {
  source: string;
  destination: string;
  statusCode: 301;
}

/**
 * Each old page, bare and as `index.html`. Next removes a trailing slash
 * (`/estudiantes/`) with its own permanent redirect before these apply.
 * `/en/faq` is also a current URL, so only its `index.html` form redirects.
 */
export function legacyRedirects(): LegacyRedirect[] {
  const redirects: LegacyRedirect[] = [
    { source: "/index.html", destination: "/es", statusCode: 301 },
    { source: "/en/index.html", destination: "/en", statusCode: 301 },
  ];

  for (const page of legacyPages) {
    for (const [prefix, destination] of [
      ["", page.es],
      ["/en", page.en],
    ] as const) {
      const base = `${prefix}/${page.old}`;
      const sources = [`${base}/index.html`];
      if (base !== destination) sources.push(base);
      for (const source of sources) {
        redirects.push({ source, destination, statusCode: 301 });
      }
    }
  }
  return redirects;
}
