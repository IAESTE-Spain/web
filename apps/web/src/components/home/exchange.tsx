import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";

/**
 * The reciprocal exchange, drawn: an internship offered in your city travels
 * one way, your place abroad travels back. The arcs draw as they scroll in.
 */
async function ExchangeDiagram({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });
  return (
    <svg
      viewBox="0 0 560 380"
      role="img"
      aria-labelledby="exchange-diagram-title"
      className="h-auto w-full overflow-visible"
    >
      <title id="exchange-diagram-title">
        {`${t("exchangeHere")} ⇄ ${t("exchangeAbroad")}: ${t("exchangeIncoming")}, ${t("exchangeOutgoing")}`}
      </title>
      <defs>
        <marker
          id="arrow-navy"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="var(--navy)" />
        </marker>
        <marker
          id="arrow-sky"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill="var(--blue)" />
        </marker>
      </defs>

      {/* Incoming: from abroad to your city. */}
      <path
        d="M440 132 C 390 22, 170 22, 120 132"
        pathLength={1}
        fill="none"
        stroke="var(--navy)"
        strokeWidth="3"
        strokeLinecap="round"
        markerEnd="url(#arrow-navy)"
        className="draw-on-view"
      />
      {/* Outgoing: from your city abroad. */}
      <path
        d="M120 248 C 170 358, 390 358, 440 248"
        pathLength={1}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="3"
        strokeLinecap="round"
        markerEnd="url(#arrow-sky)"
        className="draw-on-view"
      />

      <text
        x="280"
        y="40"
        textAnchor="middle"
        className="fill-ink text-[17px] font-bold"
      >
        {t("exchangeIncoming")}
      </text>
      <text
        x="280"
        y="364"
        textAnchor="middle"
        className="fill-blue text-[17px] font-bold"
      >
        {t("exchangeOutgoing")}
      </text>

      <g>
        <circle cx="110" cy="190" r="64" fill="var(--navy)" />
        <text
          x="110"
          y="197"
          textAnchor="middle"
          className="type-display fill-white text-[26px]"
        >
          {t("exchangeHere")}
        </text>
      </g>
      <g>
        <circle
          cx="450"
          cy="190"
          r="64"
          fill="var(--paper)"
          stroke="var(--navy)"
          strokeWidth="3"
        />
        <text
          x="450"
          y="197"
          textAnchor="middle"
          className="type-display fill-navy text-[24px]"
        >
          {t("exchangeAbroad")}
        </text>
      </g>
    </svg>
  );
}

/** The home page's "about" slot: what IAESTE is and how the exchange works. */
export function Exchange({
  exchange,
  locale,
}: {
  exchange: NonNullable<HomePage["about"]>;
  locale: Locale;
}) {
  return (
    <section aria-labelledby="exchange-title" className="bg-paper-deep">
      <div className="max-w-page px-gutter py-section mx-auto grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2
            id="exchange-title"
            className="type-display text-display-md text-navy"
          >
            {exchange.title}
          </h2>
          {exchange.lead ? (
            <p className="text-lead text-ink-soft mt-5 max-w-lg">
              {exchange.lead}
            </p>
          ) : null}
          {exchange.steps.length > 0 ? (
            <ol className="mt-10 space-y-7">
              {exchange.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[3rem_1fr] gap-4"
                >
                  <span
                    aria-hidden
                    className="type-display border-navy text-navy grid size-12 place-items-center rounded-full border-2 text-2xl"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-ink text-lg font-bold">{step.title}</h3>
                    <p className="text-ink-soft mt-1">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}
          {exchange.link ? (
            <Button asChild size="lg" className="mt-9">
              <SmartLink href={exchange.link.href}>
                {exchange.link.label}
                <ArrowRightIcon className="transition-transform duration-300 ease-(--ease-out-expo) group-hover/button:translate-x-1" />
              </SmartLink>
            </Button>
          ) : null}
        </div>
        <div className="bg-paper shadow-soft rounded-xl p-6 sm:p-10">
          <ExchangeDiagram locale={locale} />
        </div>
      </div>
    </section>
  );
}
