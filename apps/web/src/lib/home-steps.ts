import type { Locale } from "@iaeste/validators/locale";

import ca from "../../messages/ca.json";
import en from "../../messages/en.json";
import es from "../../messages/es.json";

/** The three steps of the exchange, in the order they happen. */
export const EXCHANGE_STEPS = ["find", "exchange", "go"] as const;

const MESSAGES = { es, en, ca };

/**
 * The steps as plain text, for renderers that run outside React (the
 * markdown routes). Components read the same keys through `useTranslations`.
 */
export function exchangeSteps(
  locale: Locale,
): { title: string; body: string }[] {
  const steps = MESSAGES[locale].Home.steps;
  return EXCHANGE_STEPS.map((key) => steps[key]);
}
