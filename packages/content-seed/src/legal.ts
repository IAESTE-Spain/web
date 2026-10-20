import { legalCa } from "./legal-ca";
import { legalEn } from "./legal-en";
import { legalEs } from "./legal-es";

/**
 * The privacy policy and the legal notice in Spanish, English and Catalan.
 *
 * Both need legal review before anyone publishes them. Each text opens with a
 * visible review note, and items that only IAESTE España can confirm are
 * marked "[CONFIRMAR: …]". The seed saves the texts as a draft, never
 * published.
 */
export const legalCopy = {
  es: legalEs,
  en: legalEn,
  ca: legalCa,
};
