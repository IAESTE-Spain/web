"use client";

import { useEffect } from "react";

import type { EventData } from "@/lib/analytics";
import { track } from "@/lib/analytics";

/** Sends one event when it renders, for outcomes a server page shows. */
export function TrackOnMount({
  event,
  data,
}: {
  event: string;
  data?: EventData;
}) {
  useEffect(() => {
    track(event, data);
  }, [event, data]);
  return null;
}
