import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { HomePage } from "@/lib/content";
import { Emblem, Lockup } from "../brand/logo";
import { SmartLink } from "../content/smart-link";
import { NightBand } from "../sections/night-band";

const rise = (index: number) =>
  ({ "--rise-index": index }) as React.CSSProperties;

export async function HomeHero({
  hero,
  facts,
  locale,
}: {
  hero: HomePage["hero"];
  facts: HomePage["facts"];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const sources = [
    ...new Map(
      facts.map((fact) => [fact.source.url ?? fact.source.name, fact.source]),
    ).values(),
  ];

  return (
    <NightBand image={hero.image} priority as="header" scrim="bottom">
      <div className="max-w-page px-gutter mx-auto flex min-h-[min(100svh,58rem)] flex-col pt-[calc(var(--header-height)+2.5rem)]">
        <div className="grid flex-1 items-end gap-10 pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:pb-16">
          <div>
            <Emblem className="rise mb-8 w-16 sm:w-20 lg:hidden" priority />
            {hero.eyebrow ? (
              <p className="rise text-sky mb-4 font-semibold">{hero.eyebrow}</p>
            ) : null}
            <h1
              className="rise type-display text-display-lg max-w-[17ch] text-white"
              style={rise(1)}
            >
              {hero.title}
            </h1>
            {hero.lead ? (
              <p
                className="rise text-lead mt-7 max-w-[38rem] text-white/85"
                style={rise(2)}
              >
                {hero.lead}
              </p>
            ) : null}
            {hero.primary || hero.secondary ? (
              <div
                className="rise mt-9 flex flex-col gap-3 sm:flex-row"
                style={rise(3)}
              >
                {hero.primary ? (
                  <Button asChild variant="sky" size="lg">
                    <SmartLink href={hero.primary.href}>
                      {hero.primary.label}
                      <ArrowRightIcon className="transition-transform duration-300 ease-(--ease-out-expo) group-hover/button:translate-x-1" />
                    </SmartLink>
                  </Button>
                ) : null}
                {hero.secondary ? (
                  <Button asChild variant="outline-light" size="lg">
                    <SmartLink href={hero.secondary.href}>
                      {hero.secondary.label}
                    </SmartLink>
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
          <Lockup
            priority
            className="rise hidden w-[clamp(12rem,18vw,17rem)] opacity-95 lg:block"
          />
        </div>

        {facts.length > 0 ? (
          <div className="rise border-t border-white/20 py-6" style={rise(4)}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm leading-snug text-white/70">
                    {fact.label}
                  </dt>
                  <dd className="type-display tabular text-display-xs text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 font-mono text-xs text-white/55">
              {t("sourcesNote")}{" "}
              {sources.map((source, index) => (
                <span key={source.url ?? source.name}>
                  {index > 0 ? " · " : null}
                  {source.url ? (
                    <a
                      href={source.url}
                      className="underline decoration-white/30 underline-offset-2 hover:text-white"
                    >
                      {source.name}
                    </a>
                  ) : (
                    source.name
                  )}
                </span>
              ))}
            </p>
          </div>
        ) : (
          <div className="pb-6" />
        )}
      </div>
    </NightBand>
  );
}
