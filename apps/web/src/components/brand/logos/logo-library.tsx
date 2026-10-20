"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import type { LogoColour, LogoLayout } from "@/lib/brand/guide";
import { Choices } from "../choices";
import { LogoCard } from "./logo-card";

export interface LogoEntry {
  slug: string;
  name: string;
  src: Record<LogoLayout, Record<LogoColour, string>>;
  /** The original print files, drawn in navy. */
  eps?: Record<LogoLayout, string>;
}

/**
 * The national logo and IAESTE international's logos, with one layout and
 * colour for all.
 */
export function LogoLibrary({
  national,
  international,
  note,
}: {
  national: LogoEntry;
  international: LogoEntry[];
  /** A line under the logos, from the CMS. */
  note: string;
}) {
  const t = useTranslations("BrandLogos");
  const [layout, setLayout] = useState<LogoLayout>("horizontal");
  const [colour, setColour] = useState<LogoColour>("navy");

  const card = (entry: LogoEntry, label: string, id: string) => (
    <LogoCard
      key={entry.slug}
      id={id}
      slug={entry.slug}
      name={label}
      src={entry.src[layout][colour]}
      eps={colour === "navy" ? entry.eps?.[layout] : undefined}
      layout={layout}
      colour={colour}
    />
  );

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <Choices
          variant="segmented"
          name="layout"
          legend={t("layout.label")}
          value={layout}
          onChange={setLayout}
          options={[
            { value: "horizontal", label: t("layout.horizontal") },
            { value: "vertical", label: t("layout.vertical") },
          ]}
        />
        <Choices
          variant="segmented"
          name="colour"
          legend={t("colour.label")}
          value={colour}
          onChange={setColour}
          options={[
            { value: "navy", label: t("colour.navy") },
            { value: "white", label: t("colour.white") },
          ]}
        />
      </div>
      <section aria-labelledby="logos-national" className="flex flex-col gap-4">
        <h2 id="logos-national" className="text-navy text-xl font-bold">
          {t("nationalHeading")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
          {card(national, national.name, "national")}
        </div>
      </section>
      <section
        aria-labelledby="logos-international"
        className="flex flex-col gap-4"
      >
        <div className="flex max-w-prose flex-col gap-1">
          <h2 id="logos-international" className="text-navy text-xl font-bold">
            {t("internationalHeading")}
          </h2>
          <p className="text-ink-soft">{t("internationalBody")}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {international.map((entry) => card(entry, entry.name, entry.slug))}
        </div>
      </section>
      <p className="text-ink-soft max-w-prose text-sm">{note}</p>
    </div>
  );
}
