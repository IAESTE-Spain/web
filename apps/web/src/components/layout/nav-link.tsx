"use client";

import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { StaticPathname } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";
import { navLinkClass } from "./nav";

/** A header link that marks itself as the current page or section. */
export function NavLink({
  href,
  children,
}: {
  href: StaticPathname;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        navLinkClass,
        active ? "text-white" : "text-white/80 hover:text-white",
      )}
    >
      {children}
    </Link>
  );
}
