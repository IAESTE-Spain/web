"use client";

import { useEffect } from "react";
import Script from "next/script";

import {
  createBeforeSend,
  flush,
  linkEvent,
  track,
  trackProps,
} from "@/lib/analytics";

// Set before the tracker loads: it reads the hook on every send.
if (typeof window !== "undefined") window.umamiBeforeSend = createBeforeSend();

/**
 * Tracks clicks on `data-track` elements, links to other hosts and email
 * links. Umami's own `data-umami-event` is not used: on a link it cancels the
 * click and navigates itself, which turns a client-side `Link` into a full
 * page load.
 */
function onClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const tracked = event.target.closest<HTMLElement>(
    "[data-track]:not(details)",
  );
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (tracked?.dataset.track) {
    const href = link?.getAttribute("href");
    track(tracked.dataset.track, {
      ...trackProps(tracked.dataset),
      ...(href ? { href } : {}),
    });
    return;
  }
  const found = link ? linkEvent(link.href, window.location.href) : null;
  if (found) track(found.name, found.data);
}

/** Tracks `<details data-track>` when it opens. */
function onToggle(event: Event) {
  const target = event.target;
  if (target instanceof HTMLDetailsElement && target.open) {
    const name = target.dataset.track;
    if (name) track(name, trackProps(target.dataset));
  }
}

/** Loads the Umami tracker and tracks clicks across the page. */
export function Analytics({
  src,
  websiteId,
  tag,
}: {
  src: string;
  websiteId: string;
  /** The site key, so each committee site can be filtered. */
  tag: string;
}) {
  useEffect(() => {
    // Capture phase: `toggle` does not bubble.
    document.addEventListener("click", onClick, true);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  return (
    <Script
      src={src}
      data-website-id={websiteId}
      data-tag={tag}
      data-performance="true"
      data-before-send="umamiBeforeSend"
      onLoad={flush}
    />
  );
}
