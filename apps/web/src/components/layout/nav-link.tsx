"use client";

import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { StaticPathname } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";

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
        "relative block rounded-full px-3 py-2 text-[0.9375rem] font-semibold transition-colors",
        "after:bg-sky after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-(--ease-out-expo)",
        "hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
        active ? "text-white" : "text-white/80 hover:text-white",
      )}
    >
      {children}
    </Link>
  );
}
