"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { Consent } from "@/lib/consent";
import { CONSENT_COOKIE, CONSENT_MAX_AGE, parseConsent } from "@/lib/consent";
import { serializeUtm, UTM_COOKIE, utmFromSearchParams } from "@/lib/leads/utm";

const listeners = new Set<() => void>();
/** Set by the footer's cookie settings button until the visitor answers. */
let reopened = false;

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readCookie(name: string): string | undefined {
  const entry = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${name}=`));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : undefined;
}

/** Without `maxAge` the cookie ends with the browser session. */
function writeCookie(name: string, value: string, maxAge?: number) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "SameSite=Lax",
  ];
  if (maxAge !== undefined) parts.push(`Max-Age=${String(maxAge)}`);
  if (window.location.protocol === "https:") parts.push("Secure");
  document.cookie = parts.join("; ");
}

function isOpen() {
  return reopened || parseConsent(readCookie(CONSENT_COOKIE)) === null;
}

// The server cannot see the answer, so the banner appears after hydration.
const closedOnServer = () => false;

function answer(consent: Consent) {
  writeCookie(CONSENT_COOKIE, consent, CONSENT_MAX_AGE);
  if (consent === "accepted") {
    // The proxy only stores UTMs once consent exists, so keep the ones of
    // the page the visitor accepted on.
    const utm = utmFromSearchParams(
      new URLSearchParams(window.location.search),
    );
    if (utm && !readCookie(UTM_COOKIE))
      writeCookie(UTM_COOKIE, serializeUtm(utm));
  } else {
    writeCookie(UTM_COOKIE, "", 0);
  }
  reopened = false;
  notify();
}

/** Shows the banner again so the visitor can change their answer. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        reopened = true;
        notify();
      }}
      className="cursor-pointer underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
    >
      {label}
    </button>
  );
}

/**
 * Asks before the site stores the campaign cookie. Rejecting is as easy as
 * accepting, and the site works the same either way. `title` and `text` come
 * from the CMS; without them the banner uses its own copy.
 */
export function CookieBanner({
  title,
  text,
  privacyHref,
}: {
  title?: string;
  text?: string;
  privacyHref: string;
}) {
  const t = useTranslations("CookieBanner");
  const titleId = useId();
  const ref = useRef<HTMLElement>(null);
  const open = useSyncExternalStore(subscribe, isOpen, closedOnServer);

  useEffect(() => {
    if (open && reopened) ref.current?.focus();
  }, [open]);

  if (!open) return null;
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby={titleId}
      className="bg-paper text-ink shadow-lift fixed inset-x-3 bottom-3 z-40 rounded-2xl p-5 outline-none sm:right-auto sm:left-6 sm:max-w-md sm:p-6"
    >
      <h2 id={titleId} className="font-bold">
        {title ?? t("title")}
      </h2>
      <p className="text-ink-soft mt-2 text-sm leading-relaxed">
        {text ?? t("body")}{" "}
        <a
          href={privacyHref}
          className="decoration-ink/40 hover:decoration-ink font-semibold underline underline-offset-4"
        >
          {t("more")}
        </a>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            answer("rejected");
          }}
        >
          {t("reject")}
        </Button>
        <Button
          type="button"
          onClick={() => {
            answer("accepted");
          }}
        >
          {t("accept")}
        </Button>
      </div>
    </section>
  );
}
