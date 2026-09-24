"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Result } from "../api/result";
import type { FilterValues } from "../filters";
import { countAudienceAction } from "./actions";

export type AudienceState =
  | { status: "loading"; count: number | null }
  | { status: "ready"; count: number }
  | { status: "error"; count: number | null; message: string };

const DEBOUNCE_MS = 350;

/**
 * How many confirmed leads the filters reach, recounted as the editor
 * changes them. `recount` asks again right away, for the send confirmation.
 */
export function useAudience(filters: FilterValues) {
  const [state, setState] = useState<AudienceState>({
    status: "loading",
    count: null,
  });
  const request = useRef(0);

  const recount = useCallback(async (): Promise<Result<number>> => {
    const id = ++request.current;
    setState((prev) => ({ status: "loading", count: prev.count }));
    const result = await countAudienceAction(filters);
    if (id === request.current) {
      setState((prev) =>
        result.ok
          ? { status: "ready", count: result.data }
          : {
              status: "error",
              count: prev.count,
              message: result.error.message,
            },
      );
    }
    return result;
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void recount();
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [recount]);

  return { audience: state, recount, setAudience: setState };
}
