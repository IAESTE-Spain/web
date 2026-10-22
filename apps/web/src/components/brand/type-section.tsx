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
  { weight: 500, className: "font-medium" },
  { weight: 400, className: "font-normal" },
  { weight: 300, className: "font-light" },
] as const;

/**
 * A Jost specimen in the weights we use, the opening line as it shows on the
 * site, and the notes on type.
 */
export function TypeSection({ copy }: { copy: BrandGuide["type"] }) {
  const t = useTranslations("Brand.type");
  return (
    <GuideSection id="type" title={copy.heading} lead={copy.lead}>
      <Card>
        <p aria-hidden className="text-navy text-7xl leading-none sm:text-8xl">
          <span className="font-light">Aa</span>{" "}
          <span className="font-bold italic">Aa</span>
        </p>
        <CardTitle className="mt-4">{copy.typeface.title}</CardTitle>
        <CardDescription className="max-w-2xl">
          {copy.typeface.body}
        </CardDescription>
        <div className="on-night from-blue-secondary to-blue mt-4 rounded-lg bg-linear-to-br p-6 sm:p-8">
          <p className="type-statement text-display-sm text-white">
            {copy.sample}
          </p>
          <span aria-hidden className="mt-5 block h-px w-16 bg-white/70" />
        </div>
        <dl className="mt-4">
          {weights.map(({ weight, className }) => (
            <div
              key={weight}
              className="border-line flex flex-col gap-1 border-t py-4 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <dt className="text-ink-soft tabular w-12 shrink-0 text-sm">
                {weight}
              </dt>
              <dd
                className={cn(
                  "text-navy text-2xl text-balance sm:text-3xl",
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
            <a href={brandLinks.jost} target="_blank" rel="noopener noreferrer">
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
