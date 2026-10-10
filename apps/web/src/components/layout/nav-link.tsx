"use client";

import { useParams } from "next/navigation";

import { cn } from "@iaeste/ui/lib/utils";

import type { MenuLink } from "./nav";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";
import { navLinkClass, pageHref } from "./nav";

/** A link to a page of the current site: one of its routes or its own pages. */
export type SiteLink = Exclude<MenuLink, { url: string }>;

export const siteHref = (link: SiteLink) =>
  "route" in link ? link.route : pageHref(link.page);

/** Whether a menu link points at the current page or the section it is in. */
export function useIsCurrent(): (link: MenuLink) => boolean {
  const pathname = usePathname();
  const slug = useParams<{ slug?: string }>()?.slug;
  return (link) => {
    if ("route" in link) {
      return pathname === link.route || pathname.startsWith(`${link.route}/`);
    }
    return "page" in link && pathname === "/[slug]" && slug === link.page;
  };
}

/** A header link that marks itself as the current page or section. */
export function NavLink({ link }: { link: SiteLink }) {
  const active = useIsCurrent()(link);

  return (
    <Link
      href={siteHref(link)}
      aria-current={active ? "page" : undefined}
      className={cn(
        navLinkClass,
        active ? "text-white" : "text-white/80 hover:text-white",
      )}
    >
      {"page" in link ? (
        // An editor's title can run long; the bar keeps one line.
        <span title={link.label} className="block max-w-[9rem] truncate">
          {link.label}
        </span>
      ) : (
        link.label
      )}
    </Link>
  );
}
