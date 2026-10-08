import type { ComponentProps } from "react";

import type { DetailRoute } from "@/lib/sites/links";
import { Link } from "@/i18n/navigation";

/**
 * A link to a document's page: on this site through the locale-aware
 * `Link`, or to `away`, the absolute URL on the site the document belongs
 * to (`crossSiteUrl`).
 */
export function DocLink({
  route,
  slug,
  away,
  ...props
}: Omit<ComponentProps<"a">, "href"> & {
  route: DetailRoute;
  slug: string;
  away?: string | null;
}) {
  if (away) return <a href={away} {...props} />;
  return <Link href={{ pathname: route, params: { slug } }} {...props} />;
}
