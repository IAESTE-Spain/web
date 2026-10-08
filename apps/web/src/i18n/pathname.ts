"use client";

import { usePathname as useRenderedPathname } from "next/navigation";

import type { AppPathname } from "./routing";
import { routeOfPath } from "@/lib/routes";

/**
 * The internal route of the current page, e.g. `/committees` or
 * `/blog/[slug]`. Next's pathname is the rewritten path with the site
 * segment (`/national/es/committees`) while the server renders, and the
 * public one (`/es/comites`) in the browser; both give the same route.
 */
export function usePathname(): AppPathname {
  const rendered = useRenderedPathname();
  return rendered ? (routeOfPath(rendered) ?? "/") : "/";
}
