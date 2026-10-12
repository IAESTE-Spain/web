"use client";

import type { ComponentProps } from "react";
import { useEffect, useRef } from "react";

/**
 * A form that submits itself once it mounts. Mail scanners fetch the page
 * without running scripts, so they never submit it; the form's own button
 * covers visitors without JavaScript.
 */
export function AutoSubmitForm(props: ComponentProps<"form">) {
  const ref = useRef<HTMLFormElement>(null);
  const submitted = useRef(false);
  useEffect(() => {
    if (submitted.current) return;
    submitted.current = true;
    ref.current?.requestSubmit();
  }, []);
  return <form ref={ref} {...props} />;
}
