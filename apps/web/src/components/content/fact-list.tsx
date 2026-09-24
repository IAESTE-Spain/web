import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { SourcedFact } from "@/lib/content";

/** Figures with their source and date (and scope), so each can be checked. */
export async function FactList({
  facts,
  locale,
  title,
}: {
  facts: SourcedFact[];
  locale: Locale;
  title: string;
}) {
  const [t, format] = await Promise.all([
    getTranslations({ locale, namespace: "Common" }),
    getFormatter({ locale }),
  ]);
  return (
    <section aria-labelledby="facts-title" className="bg-paper-deep">
      <div className="max-w-page px-gutter py-section mx-auto">
        <h2 id="facts-title" className="type-display text-display-sm text-navy">
          {title}
        </h2>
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
                    {fact.scope === "worldwide" ? t("worldwide") : t("spain")}{" "}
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
                {t("checked", {
                  date: format.dateTime(new Date(fact.source.checkedAt), {
                    month: "long",
                    year: "numeric",
                  }),
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
