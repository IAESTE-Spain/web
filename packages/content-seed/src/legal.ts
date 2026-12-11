import { legalCa } from "./legal-ca";
import { legalEn } from "./legal-en";
import { legalEs } from "./legal-es";

/**
 * Privacy policy and legal notice in each language. Both need legal review
 * before they go live. The seed saves them as a draft, never published, and
 * each opens with a paragraph that says so.
 */
export const legalCopy = {
  es: legalEs,
  en: legalEn,
  ca: legalCa,
};
