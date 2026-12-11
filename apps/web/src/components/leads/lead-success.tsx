"use client";

import { useEffect, useRef } from "react";
import { MailCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";

/**
 * Replaces the form once the API has the lead. If the person asked for the
 * newsletter, an email to confirm it is on its way.
 */
export function LeadSuccess({
  email,
  newsletter,
}: {
  email: string;
  newsletter: boolean;
}) {
  const t = useTranslations("LeadForm");
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus here so screen readers announce the result.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div role="status" className="flex flex-col items-start gap-4 py-2">
      <span className="bg-sky-tint text-navy grid size-14 place-items-center rounded-full">
        <MailCheckIcon aria-hidden className="size-7" />
      </span>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="type-display text-display-xs text-navy outline-none"
      >
        {t("successTitle")}
      </h3>
      <p className="text-ink max-w-prose text-lg leading-relaxed">
        {t.rich("successBody", {
          email,
          strong: (chunks) => (
            <strong className="font-semibold break-all">{chunks}</strong>
          ),
        })}
      </p>
      {newsletter ? (
        <p className="text-ink-soft max-w-prose">{t("successNewsletter")}</p>
      ) : null}
    </div>
  );
}
