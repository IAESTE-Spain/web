"use client";

import { usePathname } from "next/navigation";
import { Link, NavGroup } from "@payloadcms/ui";

import { paths } from "../paths";

const links = [
  { href: paths.leads, label: "Contactos", id: "nav-leads" },
  { href: paths.broadcasts, label: "Envíos", id: "nav-broadcasts" },
];

/**
 * Side navigation entries for the leads and broadcasts views, in the same
 * markup Payload uses for collections so they look and behave alike.
 */
export function AdminNavLinks() {
  const pathname = usePathname();

  return (
    <NavGroup label="Comunicación">
      {links.map(({ href, label, id }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            className="nav__link"
            href={href}
            id={id}
            prefetch={false}
          >
            {active ? <div className="nav__link-indicator" /> : null}
            <span className="nav__link-label">{label}</span>
          </Link>
        );
      })}
    </NavGroup>
  );
}
