"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const BadgeCanvas = dynamic(() => import("./badge-canvas"), { ssr: false });

/** True where the badge can be shown: a wide screen with a mouse, motion allowed, data not saved. */
function wanted() {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  return (
    matchMedia("(min-width: 64rem) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData
  );
}

/**
 * Holds the place of the decorative 3D badge and loads its code late: after
 * the page and its fonts have loaded, once the browser is idle and the hero
 * is in view, so it never competes with the hero photo. Renders nothing on
 * phones, touch screens, with reduced motion or with Save-Data.
 */
export function BadgeLoader({
  className,
  hitClassName,
}: {
  className?: string;
  /** Where the badge can be grabbed; it must stay clear of the hero's text. */
  hitClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !wanted()) return;
    let cancelled = false;
    let cancelIdle: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;

    const whenIdle = () => {
      if ("requestIdleCallback" in window) {
        const id = requestIdleCallback(
          () => {
            setShow(true);
          },
          { timeout: 3000 },
        );
        cancelIdle = () => {
          cancelIdleCallback(id);
        };
      } else {
        const id = setTimeout(() => {
          setShow(true);
        }, 1500);
        cancelIdle = () => {
          clearTimeout(id);
        };
      }
    };
    const whenInView = () => {
      if (cancelled) return;
      observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer?.disconnect();
        whenIdle();
      });
      observer.observe(element);
    };
    const afterLoad = () => void document.fonts.ready.then(whenInView);

    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", afterLoad);
      observer?.disconnect();
      cancelIdle?.();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {show ? <BadgeCanvas hitClassName={hitClassName} /> : null}
    </div>
  );
}
