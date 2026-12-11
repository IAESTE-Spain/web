import type { Locale } from "../types";

/** Words the page globals add around the CMS copy. */
export const LABELS: Record<
  Locale,
  {
    history: string;
    privacy: string;
    cookies: string;
    "legal-notice": string;
    updated: string;
  }
> = {
  es: {
    history: "Historia",
    privacy: "Privacidad",
    cookies: "Política de cookies",
    "legal-notice": "Aviso legal",
    updated: "Actualizado el",
  },
  en: {
    history: "History",
    privacy: "Privacy",
    cookies: "Cookie policy",
    "legal-notice": "Legal notice",
    updated: "Updated on",
  },
  ca: {
    history: "Història",
    privacy: "Privacitat",
    cookies: "Política de galetes",
    "legal-notice": "Avís legal",
    updated: "Actualitzat el",
  },
};
