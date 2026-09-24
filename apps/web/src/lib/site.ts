import { env } from "@iaeste/env/web";

/** The canonical origin, e.g. `https://iaeste.es`, without a trailing slash. */
export function siteOrigin(): string {
  return env.WEB_PUBLIC_URL.replace(/\/+$/, "");
}

/** An absolute URL on the canonical origin. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${siteOrigin()}/`).toString();
}

export const SITE_NAME = "IAESTE Spain";
