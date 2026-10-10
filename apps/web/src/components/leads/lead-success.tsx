"use client";

import { useEffect, useRef } from "react";
import { MailCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";

/**
 * Replaces the form once the API has the lead. Unless the person opted out
 * of the newsletter, an opt-in email is on its way.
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
        {t(newsletter ? "successTitle" : "successOptOutTitle")}
      </h3>
      <p className="text-ink max-w-prose text-lg leading-relaxed">
        {t.rich(newsletter ? "successBody" : "successOptOutBody", {
          email,
          strong: (chunks) => (
            <strong className="font-semibold break-all">{chunks}</strong>
          ),
        })}
      </p>
      {newsletter ? (
        <p className="text-ink-soft max-w-prose">{t("successHint")}</p>
      ) : null}
    </div>
  );
}
