import type { Locale } from "@iaeste/validators/locale";

export interface LinkConfig {
  /** Public origin of this API, for the one-click unsubscribe header. */
  apiPublicUrl: string;
  /** Public origin of the website, which hosts the pages email links open. */
  webPublicUrl: string;
}

/**
 * Pages on the website that email links open, with `?token=`. Opening one
 * changes nothing, because mail scanners open the links in every message
 * they deliver. The page asks for a click, sends the token to the API and
 * shows the outcome with `?result=`.
 */
export const webPages = {
  confirmed: { es: "/es/confirmado", en: "/en/confirmed", ca: "/ca/confirmat" },
  unsubscribed: { es: "/es/baja", en: "/en/unsubscribed", ca: "/ca/baixa" },
} as const satisfies Record<string, Record<Locale, string>>;

export type WebPage = keyof typeof webPages;

function join(origin: string, path: string): URL {
  return new URL(path, origin.endsWith("/") ? origin : `${origin}/`);
}

function webPageUrl(
  config: LinkConfig,
  page: WebPage,
  locale: Locale,
  token: string,
): string {
  const url = join(config.webPublicUrl, webPages[page][locale].slice(1));
  url.searchParams.set("token", token);
  return url.toString();
}

/** The opt-in link: the website page that asks the person to confirm. */
export function confirmUrl(
  config: LinkConfig,
  locale: Locale,
  token: string,
): string {
  return webPageUrl(config, "confirmed", locale, token);
}

/** A broadcast's footer link: the website page that asks to unsubscribe. */
export function unsubscribeUrl(
  config: LinkConfig,
  locale: Locale,
  token: string,
): string {
  return webPageUrl(config, "unsubscribed", locale, token);
}

/**
 * The RFC 8058 endpoint named in `List-Unsubscribe`. Mail clients POST to it
 * when the person presses the client's own unsubscribe button.
 */
export function oneClickUnsubscribeUrl(
  config: LinkConfig,
  token: string,
): string {
  const url = join(config.apiPublicUrl, "v1/unsubscribe");
  url.searchParams.set("token", token);
  return url.toString();
}
