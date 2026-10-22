import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { Fact } from "@/lib/content";
import { Container } from "../sections/container";
import { Section, SectionHeading } from "../sections/section";

/**
 * Figures shown as large numbers. `variant="section"` is the full list with
 * a heading; `variant="strip"` is the slim band under the home hero.
 */
export async function FactList({
  facts,
  locale,
  title,
  variant = "section",
  tone = "paper-deep",
  headingId = "facts-title",
}: {
  facts: Fact[];
  locale: Locale;
  /** The heading, or the accessible name of the strip. */
  title: string;
  variant?: "section" | "strip";
  tone?: "paper" | "paper-deep";
  headingId?: string;
}) {
  const t = await getTranslations({ locale, namespace: "Common" });
  if (facts.length === 0) return null;

  if (variant === "strip") {
    return (
      <section aria-label={title} className="border-line border-b">
        <Container className="py-6 lg:py-7">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5">
                <dt className="text-ink-soft order-2 text-sm leading-snug">
                  {fact.label}
                </dt>
                <dd className="type-display tabular text-display-xs text-navy order-1">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    );
  }

  return (
    <Section tone={tone} aria-labelledby={headingId}>
      <SectionHeading id={headingId} title={title} size="sm" />
      <dl className="bg-ink/12 mt-10 grid gap-px overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-paper flex flex-col gap-2 p-6">
            <dt className="text-ink order-2">{fact.label}</dt>
            <dd className="type-display tabular text-display-sm text-navy order-1">
              {fact.value}
            </dd>
            {fact.scope ? (
              <dd className="text-ink-soft order-3 mt-auto pt-3 text-xs">
                {fact.scope === "worldwide" ? t("worldwide") : t("spain")}
              </dd>
            ) : null}
          </div>
        ))}
      </dl>
    </Section>
  );
}
