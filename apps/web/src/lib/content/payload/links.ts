import type { CallToAction } from "../types";
import type { Maybe, WireLink } from "./wire";
import type { StaticPathname } from "@/i18n/routing";
import { coconUrl } from "@/app/cocon/site";
import { str } from "./text";

/**
 * CMS link targets (`page` on internal links, see `apps/cms/AGENTS.md`) →
 * the site's internal routes. `interest-form` is the lead form slot on the
 * students page.
 */
export const PAGE_ROUTES: Record<string, `${StaticPathname}${string}`> = {
  home: "/",
  about: "/about",
  students: "/students",
  companies: "/companies",
  universities: "/universities",
  join: "/get-involved",
  contact: "/contact",
  experiences: "/experiences",
  posts: "/blog",
  events: "/events",
  committees: "/committees",
  faq: "/faq",
  legal: "/privacy",
  "interest-form": "/students#info",
};

/** The href a CMS link points at, or undefined when it is incomplete. */
export function linkHref(link: Maybe<WireLink>): string | undefined {
  if (!link) return undefined;
  if (link.type === "external") return str(link.url);
  if (link.page === "cocon") return coconUrl();
  return link.page ? PAGE_ROUTES[link.page] : undefined;
}

/** A call to action from a CMS link; needs both a label and a target. */
export function mapLink(link: Maybe<WireLink>): CallToAction | undefined {
  const label = link?.label?.trim();
  const href = linkHref(link);
  return label && href ? { label, href } : undefined;
}
