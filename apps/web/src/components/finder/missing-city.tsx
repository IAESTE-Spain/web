"use client";

import { ArrowDownIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import { requestLeadPrefill } from "../leads/prefill";

/**
 * "No committee in your city?": sends the person to the lead form with the
 * city they searched for already filled in. Prominent when a search finds
 * nothing, quieter under a list of results.
 */
export function MissingCity({
  query,
  empty,
}: {
  query: string;
  empty: boolean;
}) {
  const t = useTranslations("Finder");
  // Without JavaScript the query string carries the city to the form.
  const href = query ? `?city=${encodeURIComponent(query)}#info` : "#info";

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3",
        empty
          ? "bg-sky-tint/60 mt-6 rounded-xl p-6 sm:p-8"
          : "border-line mt-2 border-t pt-8",
      )}
    >
      {empty ? (
        <span
          aria-hidden
          className="bg-card text-navy shadow-soft mb-1 grid size-12 place-items-center rounded-full"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none">
            <path
              d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12 7.5v5M9.5 10h5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ) : null}
      <h3
        className={cn(
          "type-display text-navy",
          empty ? "text-display-xs" : "text-xl",
        )}
      >
        {empty ? t("emptyTitle") : t("missingTitle")}
      </h3>
      <p className="text-ink-soft max-w-prose">
        {empty && query
          ? t("emptyBodyQuery", { query })
          : empty
            ? t("emptyBody")
            : t("missingBody")}
      </p>
      <Button
        asChild
        variant={empty ? "default" : "outline"}
        size={empty ? "lg" : "default"}
        className="mt-2"
      >
        <a
          href={href}
          onClick={(event) => {
            event.preventDefault();
            requestLeadPrefill(query);
          }}
        >
          {t("emptyCta")}
          <ArrowDownIcon />
        </a>
      </Button>
    </div>
  );
}
