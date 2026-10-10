import type { Locale } from "../types";

/** Words the page globals add around the CMS copy. */
export const LABELS: Record<
  Locale,
  { name: string; history: string; privacy: string; updated: string }
> = {
  es: {
    name: "IAESTE España",
    history: "Historia",
    privacy: "Privacidad",
    updated: "Actualizado el",
  },
  en: {
    name: "IAESTE Spain",
    history: "History",
    privacy: "Privacy",
    updated: "Updated on",
  },
  ca: {
    name: "IAESTE Espanya",
    history: "Història",
    privacy: "Privacitat",
    updated: "Actualitzat el",
  },
};
