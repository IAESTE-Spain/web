import type { ComponentProps } from "react";

import { Link } from "@/i18n/navigation";
import { internalRoute } from "@/lib/routes";

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Renders content links: internal routes (`/students`, `/students#info`) go
 * through the locale-aware `Link`, everything else is a plain anchor.
 */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  const internal = internalRoute(href);
  if (internal) {
    return (
      <Link href={{ pathname: internal.route, hash: internal.hash }} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
