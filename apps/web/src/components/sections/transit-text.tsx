import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { BusFrontIcon, TrainFrontIcon, TramFrontIcon } from "lucide-react";

import { cn } from "@iaeste/ui/lib/utils";

import type { TransitMode, TransitToken } from "./transit";
import { inlineWithLinks } from "../content/inline-links";
import { transitTokens } from "./transit";

type IconSystem = Extract<TransitToken, { kind: "icon" }>["system"];

const ICONS: Record<TransitMode, LucideIcon> = {
  metro: TramFrontIcon,
  bus: BusFrontIcon,
  train: TrainFrontIcon,
};

/** Pixel size of each icon file. */
const SIZES: Record<IconSystem, [number, number]> = {
  metro: [26, 26],
  emt: [96, 96],
  cercanias: [47, 26],
  suma: [227, 62],
};

/**
 * Transport copy as wayfinding: a pictogram before the word that names each
 * mode, Metrovalencia, EMT and Cercanías lines and the SUMA card as their icons, and EMT
 * numbers with no icon as badges in EMT's colours. Everything else is the text as written.
 */
export function TransitText({ text }: { text: string }) {
  return transitTokens(text).map((token, i) => {
    if (token.kind === "text") return token.text;
    if (token.kind === "mode") {
      const Icon = ICONS[token.mode];
      return (
        <span key={i} className="whitespace-nowrap">
          <Icon
            aria-hidden
            strokeWidth={1.75}
            className="mr-[0.2em] inline-block size-[1.05em] align-[-0.17em] text-[var(--list-bullet-color,var(--navy))]"
          />
          {token.text}
        </span>
      );
    }
    if (token.kind === "icon") {
      return (
        <span key={i}>
          <Image
            src={token.src}
            alt=""
            width={SIZES[token.system][0]}
            height={SIZES[token.system][1]}
            unoptimized
            className={cn(
              "inline-block",
              // EMT's numbers sit small inside a circle, so its icon is drawn a little larger to stay legible.
              token.system === "emt"
                ? "size-[1.4em] align-[-0.35em]"
                : token.system === "metro"
                  ? "size-[1.2em] align-[-0.25em]"
                  : "h-[1.2em] w-auto align-[-0.25em]",
              token.system === "suma" && "rounded-[0.15em]",
            )}
          />
          <span className="sr-only">{token.text}</span>
        </span>
      );
    }
    return (
      <span
        key={i}
        style={{ backgroundColor: token.fill, color: token.ink }}
        className="inline-flex h-[1.4em] min-w-[1.4em] items-center justify-center rounded-[0.25em] px-[0.4em] text-[0.85em] leading-none font-bold tabular-nums"
      >
        {token.text}
      </span>
    );
  });
}

/** Copy with markdown links, its plain stretches shown as `TransitText`. */
export function inlineWithTransit(text: string) {
  return inlineWithLinks(text).map((part, i) =>
    typeof part === "string" ? <TransitText key={i} text={part} /> : part,
  );
}
