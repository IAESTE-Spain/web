import type { FaqItem, Locale } from "../types";
import { faqs } from "./faq-data";
import { p, rich } from "./helpers";

/**
 * Development fixtures: the same questions the CMS seed creates, so the
 * site reads identical copy from either backend. The texts live in
 * `faq-data.ts` and `faq-students.ts`.
 */
export function faqsFor(locale: Locale): FaqItem[] {
  return faqs.map((faq, index) => ({
    id: `faq-${String(index + 1)}`,
    category: faq.category,
    question: faq.question[locale],
    answer: rich(...faq.answer[locale].map((text) => p(text))),
  }));
}
