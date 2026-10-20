import { ArrowUpRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { Card, CardDescription, CardTitle } from "@iaeste/ui/components/card";
import { cn } from "@iaeste/ui/lib/utils";

import type { BrandGuide } from "@/lib/content";
import { brandLinks } from "@/lib/brand/guide";
import { GuideSection, Note } from "./guide-parts";

const weights = [
  { weight: 700, className: "font-bold" },
  { weight: 600, className: "font-semibold" },
  { weight: 400, className: "font-normal" },
] as const;

/** A Geist specimen in the three weights we use, and the notes on type. */
export function TypeSection({ copy }: { copy: BrandGuide["type"] }) {
  const t = useTranslations("Brand.type");
  return (
    <GuideSection id="type" title={copy.heading} lead={copy.lead}>
      <Card>
        <p
          aria-hidden
          className="text-navy text-7xl leading-none font-bold tracking-tight sm:text-8xl"
        >
          Aa
        </p>
        <CardTitle className="mt-4">{copy.geist.title}</CardTitle>
        <CardDescription className="max-w-2xl">
          {copy.geist.body}
        </CardDescription>
        <dl className="mt-4">
          {weights.map(({ weight, className }) => (
            <div
              key={weight}
              className="border-line flex flex-col gap-1 border-t py-4 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <dt className="text-ink-soft w-12 shrink-0 font-mono text-sm">
                {weight}
              </dt>
              <dd
                className={cn(
                  "text-navy text-2xl tracking-tight text-balance sm:text-3xl",
                  className,
                )}
              >
                {copy.sample}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-2">
          <Button asChild variant="outline">
            <a
              href={brandLinks.geist}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("download")}
              <ArrowUpRightIcon />
            </a>
          </Button>
        </div>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Note title={copy.futura.title} body={copy.futura.body} />
        <Note title={copy.sentenceCase.title} body={copy.sentenceCase.body} />
      </div>
    </GuideSection>
  );
}
