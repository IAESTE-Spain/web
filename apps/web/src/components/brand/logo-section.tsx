import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";
import { Card } from "@iaeste/ui/components/card";
import { cn } from "@iaeste/ui/lib/utils";

import type { BrandGuide } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { spainLogos } from "@/lib/brand/guide";
import { GuideSection, Note, RuleList, SubHeading } from "./guide-parts";

const sizes = {
  horizontal: { width: 431, height: 128, className: "h-auto w-[80%]" },
  vertical: { width: 185, height: 255, className: "h-[72%] w-auto" },
} as const;

/** The two official lockups, the logo rules and what not to do with it. */
export function LogoSection({ copy }: { copy: BrandGuide["logo"] }) {
  return (
    <GuideSection
      id="logo"
      title={copy.heading}
      lead={copy.lead}
      action={
        <Button asChild variant="outline">
          <Link href="/brand/logos">
            {copy.cta}
            <ArrowRightIcon />
          </Link>
        </Button>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        {(["horizontal", "vertical"] as const).map((layout) => (
          <Card key={layout} className="gap-0 overflow-clip p-0 sm:p-0">
            <div className="grid grid-cols-2">
              {(["navy", "white"] as const).map((tone) => (
                <div
                  key={tone}
                  className={cn(
                    "flex h-36 items-center justify-center sm:h-44",
                    tone === "navy" ? "bg-card" : "bg-navy",
                  )}
                >
                  <Image
                    src={spainLogos[layout][tone]}
                    alt="IAESTE Spain"
                    width={sizes[layout].width}
                    height={sizes[layout].height}
                    unoptimized
                    className={sizes[layout].className}
                  />
                </div>
              ))}
            </div>
            <div className="border-line border-t p-6">
              <Note title={copy[layout].title} body={copy[layout].body} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
        <ClearSpace />
        <div className="grid gap-6">
          {copy.rules.map((rule) => (
            <Note key={rule.title} title={rule.title} body={rule.body} />
          ))}
        </div>
      </div>

      <div>
        <SubHeading title={copy.dontsHeading} />
        <RuleList kind="dont" items={copy.donts.map((row) => row.text)} />
      </div>
    </GuideSection>
  );
}

/**
 * The clear space rule drawn to scale: the margin around the horizontal logo
 * is the height of its I, about 15.3% of the logo's width. Padding
 * percentages resolve against the width, so the margin is
 * 15.3 / (100 + 2 × 15.3) = 11.7% of the box.
 */
function ClearSpace() {
  const corners = [
    "top-0 left-0",
    "top-0 right-0",
    "bottom-0 left-0",
    "bottom-0 right-0",
  ];
  return (
    <div className="bg-card shadow-soft rounded-xl p-6 sm:p-8">
      <div className="bg-sky-tint border-blue/40 relative border border-dashed p-[11.7%]">
        {corners.map((corner) => (
          <span
            key={corner}
            aria-hidden
            className={cn(
              "bg-sky/45 text-navy absolute grid aspect-square w-[11.7%] place-items-center text-xs font-semibold",
              corner,
            )}
          >
            I
          </span>
        ))}
        <div className="bg-card outline-blue/40 outline outline-dashed">
          <Image
            src={spainLogos.horizontal.navy}
            alt="IAESTE Spain"
            width={sizes.horizontal.width}
            height={sizes.horizontal.height}
            unoptimized
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
