import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

/**
 * Locale-aware wrappers around Next's navigation APIs. Use these, not
 * `next/link`. For the current route use `usePathname` from `./pathname`:
 * next-intl's own hook does not know about the site segment.
 */
export const { Link, redirect, permanentRedirect, useRouter, getPathname } =
  createNavigation(routing);
