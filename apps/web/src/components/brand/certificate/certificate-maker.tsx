"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { FileDownIcon, FileTextIcon } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { fieldClassName, Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import type { CertificateCommittee } from "./certificate";
import { Field, NativeSelect } from "@/components/leads/fields";
import { track } from "@/lib/analytics";
import { Certificate } from "./certificate";

/** Today in the visitor's time zone, as `YYYY-MM-DD`. */
function localToday(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
const noSubscription = () => () => undefined;

/**
 * The certificate form and its live preview. "Save as PDF" opens the
 * browser's print dialog; `globals.css` prints only the `data-print-root`
 * element, on one A4 landscape page.
 */
export function CertificateMaker({
  committees,
}: {
  committees: CertificateCommittee[];
}) {
  const t = useTranslations("BrandCertificate");
  const format = useFormatter();
  const id = useId();

  const [committeeSlug, setCommitteeSlug] = useState("");
  const [recipient, setRecipient] = useState("");
  const [reason, setReason] = useState(() => t("reasonDefault"));
  const [pickedDate, setPickedDate] = useState("");
  const [signerName, setSignerName] = useState("");
  const [signerRole, setSignerRole] = useState("");

  // The page is prerendered, so today's date is only known in the browser.
  const today = useSyncExternalStore(noSubscription, localToday, () => "");
  const date = pickedDate || today;
  const committee = committees.find((c) => c.slug === committeeSlug);

  const print = () => {
    track("certificate-print", { committee: committeeSlug || "national" });
    window.print();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:items-start xl:gap-14">
      <form
        aria-labelledby={`${id}-title`}
        className="bg-card shadow-soft overflow-clip rounded-xl"
        onSubmit={(event) => {
          event.preventDefault();
          print();
        }}
      >
        <header className="border-line bg-sky-tint/60 flex items-start gap-4 border-b px-5 py-5 sm:px-6">
          <span className="bg-blue grid size-10 shrink-0 place-items-center rounded-lg text-white">
            <FileTextIcon aria-hidden className="size-5" />
          </span>
          <div>
            <h2 id={`${id}-title`} className="text-navy font-semibold">
              {t("form.title")}
            </h2>
            <p className="text-ink-soft mt-0.5 text-sm">{t("form.lead")}</p>
          </div>
        </header>
        <div className="flex flex-col gap-6 px-5 py-6 sm:px-6">
          <Field id={`${id}-recipient`} label={t("form.recipient")}>
            <Input
              id={`${id}-recipient`}
              value={recipient}
              onChange={(event) => {
                setRecipient(event.target.value);
              }}
              placeholder={t("recipientPlaceholder")}
              maxLength={60}
              autoComplete="off"
            />
          </Field>
          <Field id={`${id}-committee`} label={t("form.committee")}>
            <NativeSelect
              id={`${id}-committee`}
              value={committeeSlug}
              onChange={(event) => {
                setCommitteeSlug(event.target.value);
              }}
            >
              <option value="">{t("form.national")}</option>
              {committees.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field
            id={`${id}-reason`}
            label={t("form.reason")}
            hint={t("form.reasonHint")}
          >
            <textarea
              id={`${id}-reason`}
              aria-describedby={`${id}-reason-hint`}
              value={reason}
              onChange={(event) => {
                setReason(event.target.value);
              }}
              rows={5}
              maxLength={320}
              className={cn(fieldClassName, "resize-y py-3 leading-relaxed")}
            />
          </Field>
          <Field id={`${id}-date`} label={t("form.date")}>
            <Input
              id={`${id}-date`}
              type="date"
              value={date}
              onChange={(event) => {
                setPickedDate(event.target.value);
              }}
            />
          </Field>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <Field id={`${id}-signer`} label={t("form.signerName")}>
              <Input
                id={`${id}-signer`}
                value={signerName}
                onChange={(event) => {
                  setSignerName(event.target.value);
                }}
                placeholder={t("signerPlaceholder")}
                maxLength={60}
                autoComplete="name"
              />
            </Field>
            <Field id={`${id}-role`} label={t("form.signerRole")}>
              <Input
                id={`${id}-role`}
                value={signerRole}
                onChange={(event) => {
                  setSignerRole(event.target.value);
                }}
                placeholder={t("signerRolePlaceholder")}
                maxLength={80}
                autoComplete="organization-title"
              />
            </Field>
          </div>
        </div>
        <footer className="border-line flex flex-col gap-3 border-t px-5 py-5 sm:px-6">
          <Button type="submit" size="lg" className="w-full">
            <FileDownIcon aria-hidden />
            {t("print")}
          </Button>
          <p className="text-ink-soft text-sm">{t("printHint")}</p>
        </footer>
      </form>

      <section
        aria-labelledby={`${id}-preview`}
        className="flex flex-col gap-3 lg:sticky lg:top-28"
      >
        <h2
          id={`${id}-preview`}
          className="text-ink-soft text-sm font-semibold"
        >
          {t("preview")}
        </h2>
        <div
          data-print-root
          className="shadow-lift ring-line @container overflow-hidden rounded-md ring-1 print:rounded-none print:shadow-none print:ring-0"
        >
          <Certificate
            committee={committee}
            recipient={recipient}
            reason={reason}
            date={
              date
                ? format.dateTime(new Date(`${date}T12:00:00Z`), {
                    dateStyle: "long",
                    timeZone: "UTC",
                  })
                : ""
            }
            signerName={signerName}
            signerRole={signerRole}
          />
        </div>
      </section>
    </div>
  );
}
