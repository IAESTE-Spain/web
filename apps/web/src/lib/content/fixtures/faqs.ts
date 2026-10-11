import { faqs } from "@iaeste/content-seed/faq";

import type { FaqItem, Locale } from "../types";
import { p, rich } from "./helpers";

/**
 * Development fixtures: the questions the CMS seed creates
 * (`@iaeste/content-seed/faq`), so the site reads identical copy from
 * either backend.
 */
export function faqsFor(locale: Locale): FaqItem[] {
  return faqs.map((faq, index) => ({
    id: `faq-${String(index + 1)}`,
    category: faq.category,
    question: faq.question[locale],
    answer: rich(...faq.answer[locale].map((text) => p(text))),
  }));
}
