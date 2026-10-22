import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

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
      className="h-24 w-auto self-start"
    />
  );
}

/**
 * A certificate of recognition on one A4 landscape sheet, after IAESTE's own
 * certificate: the lockup, the heading, the recipient over a short gradient
 * rule, the reason, a signature line, the emblem, and the geometric artwork
 * down the right edge.
 */
export function Certificate({
  committee,
  recipient,
  reason,
  date,
  signerName,
  signerRole,
}: CertificateProps) {
  const t = useTranslations("BrandCertificate");
  const issuer = committee?.name ?? t("form.national");
  return (
    <article
      style={sheetUnit}
      className="text-navy relative aspect-[297/210] w-full overflow-hidden bg-white"
    >
      <Image
        src="/brand/certificate-art.svg"
        alt=""
        width={750}
        height={1247}
        unoptimized
        loading="eager"
        className="absolute top-0 right-0 h-full w-auto"
      />

      <div className="relative flex h-full max-w-190 flex-col pt-13 pl-18">
        <Logo committee={committee} />

        <p className="mt-15 text-[calc(var(--spacing)*13)] leading-none font-bold tracking-[-0.01em]">
          {t("heading")}
        </p>
        <p className="mt-5 text-[calc(var(--spacing)*6)] font-light">
          {t("awardedTo")}
        </p>

        <p className="mt-10 max-w-165 text-[calc(var(--spacing)*10.5)] leading-[1.12] font-medium tracking-[-0.01em] text-balance">
          <Filled value={recipient} placeholder={t("recipientPlaceholder")} />
        </p>
        <span
          aria-hidden
          className="mt-4 h-[calc(var(--spacing)*0.9)] w-46 shrink-0 bg-linear-to-r from-[#527AB7] to-[#7CC0B1]"
        />

        <p className="text-ink mt-5 max-w-156 text-[calc(var(--spacing)*4.4)] leading-[1.5] text-pretty">
          {withPlaceholders(reason)}
        </p>
        <p className="text-ink-soft mt-3 text-[calc(var(--spacing)*3.8)]">
          {[committee?.city, date].filter(Boolean).join(", ")}
        </p>
      </div>

      <div className="absolute bottom-14 left-18 w-64 border-t-[calc(var(--spacing)*0.3)] border-[#CFD4DA] pt-2.5 text-[calc(var(--spacing)*3.8)] leading-snug">
        <p className="font-semibold">
          <Filled value={signerName} placeholder={t("signerPlaceholder")} />
        </p>
        <p className="text-ink-soft">
          <Filled value={signerRole} placeholder={t("signerRolePlaceholder")} />
        </p>
      </div>

      <div className="absolute bottom-11 left-105 flex w-60 -translate-x-1/2 flex-col items-center gap-2.5 text-center">
        <Image
          src="/brand/emblem-navy.svg"
          alt=""
          width={602}
          height={647}
          unoptimized
          loading="eager"
          className="h-30 w-auto"
        />
        <p className="text-[calc(var(--spacing)*4.8)] leading-tight">
          {issuer}
        </p>
      </div>
    </article>
  );
}
