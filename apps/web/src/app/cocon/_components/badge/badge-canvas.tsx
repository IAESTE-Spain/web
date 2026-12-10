"use client";

import { useEffect, useRef } from "react";

import { mountBadge } from "./scene";

/**
 * The 3D badge, drawn over its whole container. Only the element with
 * `hitClassName` takes the pointer. Loaded only through `BadgeLoader`, never
 * rendered on the server.
 */
export default function BadgeCanvas({
  hitClassName,
}: {
  hitClassName?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const hit = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      root.current && hit.current
        ? mountBadge(root.current, hit.current)
        : undefined,
    [],
  );
  return (
    <div ref={root} className="absolute inset-0">
      <div ref={hit} className={hitClassName} />
    </div>
  );
}
