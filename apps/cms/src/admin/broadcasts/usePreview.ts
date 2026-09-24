"use client";

import { useEffect, useRef, useState } from "react";

import type { Locale } from "@iaeste/validators/locale";

import type { Preview } from "./service";
import { previewAction } from "./actions";

export type PreviewState =
  | { status: "empty" }
  | { status: "loading"; preview: Preview | null }
  | { status: "ready"; preview: Preview }
  | { status: "error"; preview: Preview | null; message: string };

const DEBOUNCE_MS = 700;

/** The rendered email, refreshed a moment after the editor stops typing. */
export function usePreview(subject: string, body: string, locale: Locale) {
  const [state, setState] = useState<PreviewState>({ status: "empty" });
  const request = useRef(0);

  const empty = !subject.trim() || !body.trim();

  useEffect(() => {
    if (empty) return;
    const timer = setTimeout(() => {
      const id = ++request.current;
      setState((prev) => ({
        status: "loading",
        preview: "preview" in prev ? prev.preview : null,
      }));
      void previewAction({ subject, body, locale }).then((result) => {
        if (id !== request.current) return;
        setState((prev) =>
          result.ok
            ? { status: "ready", preview: result.data }
            : {
                status: "error",
                preview: "preview" in prev ? prev.preview : null,
                message: result.error.fields
                  ? Object.values(result.error.fields).join(" ")
                  : result.error.message,
              },
        );
      });
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [empty, subject, body, locale]);

  return empty ? ({ status: "empty" } as const) : state;
}
