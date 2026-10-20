import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

import type { BrandGuide } from "@/lib/content";
import { brandGradients, brandSwatches, gradientCss } from "@/lib/brand/guide";
import { CopyHex } from "./copy-hex";
import { GuideSection, SubHeading } from "./guide-parts";

/** The official palette, each colour with its use, and the offer gradients. */
export function ColourSection({ copy }: { copy: BrandGuide["colour"] }) {
  const t = useTranslations("Brand.colour");
  const swatches = copy.swatches.flatMap((row) => {
    const swatch = brandSwatches.find((s) => s.key === row.token);
    return swatch ? [{ ...row, hex: swatch.hex }] : [];
  });
  return (
    <GuideSection id="colour" title={copy.heading} lead={copy.lead}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {swatches.map(({ token, name, use, hex }, index) => (
          <li
            key={token}
            className={cn(
              "bg-card shadow-soft flex flex-col overflow-clip rounded-xl",
              index === 0 && "col-span-2 sm:col-span-1",
            )}
          >
            <div
              className="border-line h-24 border-b sm:h-28"
              style={{ backgroundColor: hex }}
            />
            <div className="flex flex-1 flex-col gap-1 p-4 sm:p-5">
              <h3 className="text-navy font-semibold">{name}</h3>
              <p className="text-ink-soft text-sm">{use}</p>
              <div className="mt-auto pt-2">
                <CopyHex
                  hex={hex}
                  label={t("copy", { hex })}
                  copiedLabel={t("copied")}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div>
        <SubHeading title={copy.gradientsHeading} body={copy.gradientsBody} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {brandGradients.map(({ key, stops }) => (
            <li
              key={key}
              className="bg-card shadow-soft overflow-clip rounded-xl"
            >
              <div
                className="h-28 sm:h-36"
                style={{ backgroundImage: gradientCss(stops) }}
              />
              <div className="p-4 sm:p-5">
                <h4 className="text-navy font-semibold">
                  {t(`gradients.${key}`)}
                </h4>
                <p className="text-ink-soft mt-1 font-mono text-sm">
                  {stops.join(" · ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </GuideSection>
  );
}
