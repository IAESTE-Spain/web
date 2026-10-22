import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { Actions } from "../sections/actions";
import { Section, SectionHeading } from "../sections/section";

export const EXCHANGE_STEPS = ["find", "exchange", "go"] as const;

/**
 * The home page's "about" slot: what IAESTE is, and the reciprocal exchange
 * in three steps. The heading and lead come from the content; the steps are
 * the site's own copy, because the mechanism never changes.
 */
export async function Exchange({
  exchange,
  locale,
  tone = "paper-deep",
  headingId = "exchange-title",
}: {
  exchange: NonNullable<HomePage["about"]>;
  locale: Locale;
  tone?: "paper" | "paper-deep";
  headingId?: string;
}) {
  const t = await getTranslations({ locale, namespace: "Home" });
  return (
    <Section tone={tone} aria-labelledby={headingId}>
      <SectionHeading
        id={headingId}
        title={exchange.title}
        lead={exchange.lead}
      />
      <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-x-8">
        {EXCHANGE_STEPS.map((key, index) => (
          <li
            key={key}
            className="before:bg-navy/15 relative flex gap-4 before:absolute before:top-10 before:-bottom-8 before:left-5 before:w-px last:before:hidden md:flex-col md:gap-5 md:before:top-6 md:before:-right-8 md:before:bottom-auto md:before:left-12 md:before:h-px md:before:w-auto"
          >
            <span
              aria-hidden
              className="type-display bg-blue-strong grid size-10 shrink-0 place-items-center rounded-full text-lg text-white md:size-12 md:text-xl"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-ink text-lg font-bold">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="text-ink-soft mt-1.5">{t(`steps.${key}.body`)}</p>
            </div>
          </li>
        ))}
      </ol>
      {exchange.link ? (
        <Actions className="mt-10 md:mt-12">
          <Button asChild size="lg">
            <SmartLink
              href={exchange.link.href}
              data-track="cta-click"
              data-track-place="exchange"
            >
              {exchange.link.label}
              <ArrowRightIcon />
            </SmartLink>
          </Button>
        </Actions>
      ) : null}
    </Section>
  );
}
