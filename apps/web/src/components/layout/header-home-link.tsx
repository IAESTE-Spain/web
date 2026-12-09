"use client";

import type { ComponentProps, ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";

export function HeaderHomeLink({
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { children: ReactNode }) {
  const pathname = usePathname();
  const href = pathname === "/cocon" ? "/cocon" : "/";

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
