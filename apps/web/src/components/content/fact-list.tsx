import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { SourcedFact } from "@/lib/content";
import { Container } from "../sections/container";
import { Section, SectionHeading } from "../sections/section";

/**
 * Figures with their source and date (and scope), so each can be checked.
 * `variant="section"` is the full list with a heading; `variant="strip"` is
 * the slim band under the home hero, with the sources on one line.
 */
export async function FactList({
  facts,
  locale,
  title,
  variant = "section",
}: {
  facts: SourcedFact[];
  locale: Locale;
  /** The heading, or the accessible name of the strip. */
  title: string;
  variant?: "section" | "strip";
}) {
  const [t, format] = await Promise.all([
    getTranslations({ locale }),
    getFormatter({ locale }),
  ]);
  if (facts.length === 0) return null;

  if (variant === "strip") {
    const sources = [
      ...new Map(
        facts.map((fact) => [fact.source.url ?? fact.source.name, fact.source]),
      ).values(),
    ];
    return (
      <section aria-label={title} className="border-line border-b">
        <Container className="py-6 lg:py-7">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse gap-0.5">
                <dt className="text-ink-soft text-sm leading-snug">
                  {fact.label}
                </dt>
                <dd className="type-display tabular text-display-xs text-navy">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-ink-soft text-2xs mt-4 font-mono">
            {t("Home.sourcesNote")}{" "}
            {sources.map((source, index) => (
              <span key={source.url ?? source.name}>
                {index > 0 ? " · " : null}
                {source.url ? (
                  <a
                    href={source.url}
                    className="decoration-ink/30 hover:text-ink underline underline-offset-2"
                  >
                    {source.name}
                  </a>
                ) : (
                  source.name
                )}
              </span>
            ))}
          </p>
        </Container>
      </section>
    );
  }

  return (
    <Section tone="paper-deep" aria-labelledby="facts-title">
      <SectionHeading id="facts-title" title={title} size="sm" />
      <dl className="bg-ink/12 mt-10 grid gap-px overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-paper flex flex-col gap-2 p-6">
            <dt className="text-ink order-2">{fact.label}</dt>
            <dd className="type-display tabular text-display-sm text-navy order-1">
              {fact.value}
            </dd>
            <dd className="text-ink-soft order-3 mt-auto pt-3 text-xs">
              {fact.scope ? (
                <>
                  {fact.scope === "worldwide"
                    ? t("Common.worldwide")
                    : t("Common.spain")}{" "}
                  ·{" "}
                </>
              ) : null}
              {fact.source.url ? (
                <a
                  href={fact.source.url}
                  className="decoration-ink/30 hover:text-ink underline underline-offset-2"
                >
                  {fact.source.name}
                </a>
              ) : (
                fact.source.name
              )}
              ,{" "}
              {t("Common.checked", {
                date: format.dateTime(new Date(fact.source.checkedAt), {
                  month: "long",
                  year: "numeric",
                }),
              })}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
