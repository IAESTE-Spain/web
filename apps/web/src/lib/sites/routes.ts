import type { AppPathname } from "@/i18n/routing";

/**
 * Which pages a committee site has. "national" pages exist only on the
 * national site: a committee host redirects them there, and committee
 * navigation links to them on the national origin. "cocon" is the CoCon
 * site's home: every host redirects it there. Every route has to be listed,
 * so a new page cannot ship without deciding.
 */
export const routeAvailability = {
  "/": "all",
  "/about": "all",
  "/students": "national",
  "/companies": "national",
  "/universities": "national",
  "/experiences": "all",
  "/experiences/[slug]": "all",
  "/blog": "all",
  "/blog/[slug]": "all",
  "/events": "all",
  "/events/[slug]": "all",
  "/committees": "national",
  "/get-involved": "all",
  "/cocon": "cocon",
  "/contact": "national",
  "/faq": "national",
  "/privacy": "national",
  "/confirmed": "national",
  "/unsubscribed": "national",
  "/brand": "national",
  "/brand/posts": "national",
  "/brand/logos": "national",
  "/brand/logo-generator": "national",
  "/brand/certificate": "national",
  "/brand/covers": "national",
  "/[slug]": "all",
} as const satisfies Record<AppPathname, "all" | "national" | "cocon">;

export function isNationalOnly(route: AppPathname): boolean {
  return routeAvailability[route] === "national";
}
