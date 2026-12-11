import type { Locale } from "../types";

/** Words the page globals add around the CMS copy. */
export const LABELS: Record<
  Locale,
  { history: string; privacy: string; updated: string }
> = {
  es: {
    history: "Historia",
    privacy: "Privacidad",
    updated: "Actualizado el",
  },
  en: {
    history: "History",
    privacy: "Privacy",
    updated: "Updated on",
  },
  ca: {
    history: "Història",
    privacy: "Privacitat",
    updated: "Actualitzat el",
  },
};
