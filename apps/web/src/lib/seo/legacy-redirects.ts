/**
 * Permanent redirects from the previous iaeste.es (a static WordPress
 * export). Old Spanish pages lived at the root (`/estudiantes/`), English ones
 * under `/en/`, and both were also reachable as `.../index.html`.
 *
 * Imported by `next.config.ts`, so this file uses no path aliases.
 */

/** Old slug → new public path, per language. */
export const legacyPages: { old: string; es: string; en: string }[] = [
  { old: "sobre-iaeste", es: "/sobre-nosotros", en: "/en/about" },
  { old: "mision-y-valores", es: "/sobre-nosotros", en: "/en/about" },
  { old: "estudiantes", es: "/estudiantes", en: "/en/students" },
  { old: "ventajas", es: "/estudiantes", en: "/en/students" },
  { old: "experiencias", es: "/experiencias", en: "/en/experiences" },
  { old: "empresas", es: "/empresas", en: "/en/companies" },
  {
    old: "entidades-patrocinadoras",
    es: "/empresas",
    en: "/en/companies",
  },
  { old: "universidades", es: "/universidades", en: "/en/universities" },
  { old: "unete-a-iaeste", es: "/universidades", en: "/en/universities" },
  {
    old: "union-entre-universidades-y-extranjero",
    es: "/universidades",
    en: "/en/universities",
  },
  { old: "contacto", es: "/contacto", en: "/en/contact" },
  { old: "faq", es: "/faq", en: "/en/faq" },
  {
    old: "politica-de-proteccion-de-datos",
    es: "/privacidad",
    en: "/en/privacy",
  },
  { old: "sus-datos-seguros", es: "/privacidad", en: "/en/privacy" },
  { old: "politica-de-cookies", es: "/cookies", en: "/en/cookies" },
];

/**
 * `/es` URLs to serve in place instead of redirecting to the same path
 * without `/es`. Some browsers hold a cached permanent redirect from
 * `/estudiantes` to `/es/estudiantes`, so redirecting back would loop.
 * shortcut: keeps these pages reachable at two URLs, remove from mid 2027.
 */
export const servedWithPrefix: ReadonlySet<string> = new Set(
  legacyPages
    .filter((page) => page.es === `/${page.old}`)
    .map((page) => `/es${page.es}`),
);

export interface LegacyRedirect {
  source: string;
  destination: string;
  statusCode: 301;
}

/**
 * Each old page, bare and as `index.html`. Next removes a trailing slash
 * (`/estudiantes/`) with its own permanent redirect before these apply.
 * An old path that is also a current URL, such as `/faq`, redirects only in
 * its `index.html` form.
 */
export function legacyRedirects(): LegacyRedirect[] {
  const redirects: LegacyRedirect[] = [
    { source: "/index.html", destination: "/", statusCode: 301 },
    { source: "/en/index.html", destination: "/en", statusCode: 301 },
    { source: "/index.php", destination: "/", statusCode: 301 },
    // The old contact page had one subpage per regional delegation.
    {
      source: "/contacto/:delegation",
      destination: "/comites",
      statusCode: 301,
    },
    {
      source: "/sobre-iaeste/:section",
      destination: "/sobre-nosotros",
      statusCode: 301,
    },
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
