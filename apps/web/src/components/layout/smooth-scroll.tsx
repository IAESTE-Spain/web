"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import "lenis/dist/lenis.css";

/**
 * Eases wheel and trackpad scrolling of the page. The browser still owns the
 * scroll position, so find in page, the keyboard, sticky elements and the
 * scroll-driven CSS animations behave as without it; touch stays native.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      // Twice the default: settles quickly instead of gliding on.
      lerp: 0.2,
      anchors: true,
      respectReducedMotion: true,
      // Scroll areas inside the page (menus, previews) scroll natively.
      allowNestedScroll: true,
      // A wheel something else already handled, like a map zooming or an
      // open dialog locking the page, must not scroll the page too.
      virtualScroll: ({ event }) => !event.defaultPrevented,
    });
    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
