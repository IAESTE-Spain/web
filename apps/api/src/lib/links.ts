import type { Locale } from "@iaeste/validators/locale";

export interface LinkConfig {
  /** Public origin of this API, for links inside emails. */
  apiPublicUrl: string;
  /** Public origin of the website, for redirects after a link is followed. */
  webPublicUrl: string;
}

/**
 * Pages on the website that show the outcome of an email link. The website
 * owns them; the API only redirects there with `?result=`.
 */
export const webPages = {
  confirmed: { es: "/es/confirmado", en: "/en/confirmed", ca: "/ca/confirmat" },
  unsubscribed: { es: "/es/baja", en: "/en/unsubscribed", ca: "/ca/baixa" },
} as const satisfies Record<string, Record<Locale, string>>;

export type WebPage = keyof typeof webPages;

function join(origin: string, path: string): URL {
  return new URL(path, origin.endsWith("/") ? origin : `${origin}/`);
}

export function confirmUrl(config: LinkConfig, token: string): string {
  const url = join(config.apiPublicUrl, "v1/leads/confirm");
  url.searchParams.set("token", token);
  return url.toString();
}

export function unsubscribeUrl(config: LinkConfig, token: string): string {
  const url = join(config.apiPublicUrl, "v1/unsubscribe");
  url.searchParams.set("token", token);
  return url.toString();
}

export function webResultUrl(
  config: LinkConfig,
  page: WebPage,
  locale: Locale,
  result: string,
): string {
  const url = join(config.webPublicUrl, webPages[page][locale].slice(1));
  url.searchParams.set("result", result);
  return url.toString();
}
