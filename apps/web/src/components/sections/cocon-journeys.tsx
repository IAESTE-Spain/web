import { ChevronDownIcon, PlaneIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

import type { Journey } from "@/lib/content";
import { inlineWithTransit } from "./transit-text";

/**
 * Ways to reach València, one airport per row like a departures board: code,
 * name, time and price at a glance, the steps folded underneath. The first
 * airport, the nearest, starts open.
 */
export function CoconJourneys({ journeys }: { journeys: Journey[] }) {
  return (
    <ul className="divide-ink/12 border-ink/12 divide-y border-y">
      {journeys.map((journey, index) => (
        <li key={journey.code}>
          <details className="group" open={index === 0}>
            <summary className="grid cursor-pointer list-none grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-x-4 py-5 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto_auto] sm:gap-x-6 [&::-webkit-details-marker]:hidden">
              <span className="type-display text-display-sm text-navy leading-none tracking-[-0.02em]">
                {journey.code}
              </span>
              <span className="min-w-0">
                <h3 className="text-ink flex items-center gap-2 text-lg leading-snug font-bold">
                  <PlaneIcon
                    aria-hidden
                    strokeWidth={1.75}
                    className="size-5 shrink-0 text-[var(--list-bullet-color,var(--navy))]"
                  />
                  {journey.name}
                </h3>
                <JourneyFacts journey={journey} className="mt-1 sm:hidden" />
              </span>
              <JourneyFacts
                journey={journey}
                className="hidden justify-end sm:flex"
              />
              <ChevronDownIcon
                aria-hidden
                className="text-ink-soft size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <div className="text-ink-soft pb-6 sm:pl-[7rem]">
              {journey.note ? <p className="mb-2">{journey.note}</p> : null}
              {journey.steps.length > 0 ? (
                <ol className="list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-[var(--list-bullet-color,var(--navy))]">
                  {journey.steps.map((step) => (
                    <li key={step} className="pl-1">
                      {inlineWithTransit(step)}
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

/** Time and price, as spans because a summary holds only phrasing content. */
function JourneyFacts({
  journey,
  className,
}: {
  journey: Journey;
  className: string;
}) {
  const t = useTranslations("CoCon.journeys");
  if (!journey.duration && !journey.price) return null;
  return (
    <span className={cn("flex flex-wrap gap-x-4 gap-y-0.5", className)}>
      {journey.duration ? (
        <span className="text-ink font-semibold tabular-nums">
          <span className="sr-only">{t("duration")}: </span>
          {journey.duration}
        </span>
      ) : null}
      {journey.price ? (
        <span className="text-ink-soft tabular-nums">
          <span className="sr-only">{t("price")}: </span>
          {journey.price}
        </span>
      ) : null}
    </span>
  );
}
