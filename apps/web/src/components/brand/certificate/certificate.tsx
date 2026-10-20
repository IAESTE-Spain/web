import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

import { committeeLogo, spainLogos } from "@/lib/brand/guide";

export interface CertificateCommittee {
  slug: string;
  name: string;
  city: string;
}

export interface CertificateProps {
  committee?: CertificateCommittee;
  recipient: string;
  reason: string;
  /** The date as it reads on the certificate. */
  date: string;
  signerName: string;
  signerRole: string;
}

/*
 * The sheet is laid out in millimetres of an A4 landscape page. Tailwind's
 * spacing unit is set to 1/297 of the container's width, so `p-16` is 16 mm
 * when it prints at 297 mm wide and the same proportion in the preview.
 */
const sheetUnit = { "--spacing": "calc(100cqw / 297)" } as CSSProperties;

/** `[like this]` marks text the person still has to replace. */
function withPlaceholders(text: string) {
  return text.split(/(\[[^\]]*\])/).map((part, index) =>
    /^\[.*\]$/.test(part) ? (
      <mark
        key={index}
        className="bg-sky-tint text-inherit print:bg-transparent"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Shows the value, or the field's placeholder in grey on screen only. */
function Filled({
  value,
  placeholder,
}: {
  value: string;
  placeholder: string;
}) {
  return value.trim() ? (
    value
  ) : (
    <span className="text-ink-soft/45 print:invisible">{placeholder}</span>
  );
}

function Logo({ committee }: { committee?: CertificateCommittee }) {
  const t = useTranslations("BrandCertificate");
  const wanted = committee
    ? committeeLogo(committee.slug, "horizontal", "navy")
    : spainLogos.horizontal.navy;
  // A committee whose logo file is missing gets the IAESTE Spain lockup.
  const [failed, setFailed] = useState<string>();
  return (
    <Image
      src={failed === wanted ? spainLogos.horizontal.navy : wanted}
      alt={committee?.name ?? t("form.national")}
      width={431}
      height={128}
      unoptimized
      loading="eager"
      onError={() => {
        setFailed(wanted);
      }}
      className="h-16 w-auto self-start"
    />
  );
}

/** A certificate of recognition on one A4 landscape sheet. */
export function Certificate({
  committee,
  recipient,
  reason,
  date,
  signerName,
  signerRole,
}: CertificateProps) {
  const t = useTranslations("BrandCertificate");
  return (
    <article
      style={sheetUnit}
      className="text-ink relative aspect-[297/210] w-full overflow-hidden bg-white"
    >
      <div className="border-navy absolute inset-8 flex flex-col rounded-[calc(var(--spacing)*2)] border-[calc(var(--spacing)*0.5)] px-20 pt-16 pb-14">
        <Logo committee={committee} />

        <div className="mt-auto">
          <p className="text-blue-strong flex items-center gap-4 text-[calc(var(--spacing)*5)] font-semibold">
            <span aria-hidden className="bg-blue h-1 w-10 rounded-full" />
            {t("heading")}
          </p>
          <p className="text-ink-soft mt-12 text-[calc(var(--spacing)*4.5)]">
            {t("awardedTo")}
          </p>
          <p className="text-navy mt-2 text-[calc(var(--spacing)*15)] leading-[1.05] font-semibold tracking-[-0.02em] text-balance">
            <Filled value={recipient} placeholder={t("recipientPlaceholder")} />
          </p>
          <p className="mt-7 max-w-200 text-[calc(var(--spacing)*5.2)] leading-[1.45] text-pretty">
            {withPlaceholders(reason)}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-16">
          <p className="text-ink-soft text-[calc(var(--spacing)*4.2)]">
            {[committee?.city, date].filter(Boolean).join(", ")}
          </p>
          <div
            className={cn(
              "border-navy w-80 shrink-0 border-t-[calc(var(--spacing)*0.35)] pt-3",
              "text-[calc(var(--spacing)*4.2)]",
            )}
          >
            <p className="text-navy font-semibold">
              <Filled value={signerName} placeholder={t("signerPlaceholder")} />
            </p>
            <p className="text-ink-soft mt-0.5">
              <Filled
                value={signerRole}
                placeholder={t("signerRolePlaceholder")}
              />
            </p>
          </div>
        </div>

        <p className="text-ink-soft absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white px-4 text-[calc(var(--spacing)*3.4)]">
          iaeste.es
        </p>
      </div>
    </article>
  );
}
