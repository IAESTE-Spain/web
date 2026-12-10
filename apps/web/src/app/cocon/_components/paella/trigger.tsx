"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { NextIntlClientProvider } from "next-intl";
import { createPortal } from "react-dom";

import type { Locale } from "@iaeste/validators/locale";

import { paellaMessages } from "./messages";
import styles from "./trigger.module.css";

/** A dot that turns out to be a pan. The game and its copy load on press. */
export function PaellaTrigger({
  label,
  locale,
}: {
  label: string;
  locale: Locale;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const [game, setGame] = useState<ReactNode>(null);
  const [loading, setLoading] = useState(false);

  async function open() {
    if (loading) return;
    setLoading(true);
    try {
      const [{ PaellaGame }, messages] = await Promise.all([
        import("./game"),
        paellaMessages(locale),
      ]);
      setGame(
        <NextIntlClientProvider locale={locale} messages={messages}>
          <PaellaGame
            onClose={() => {
              setGame(null);
              button.current?.focus();
            }}
          />
        </NextIntlClientProvider>,
      );
    } catch {
      // Offline, or the site was redeployed since the page loaded. Pressing
      // the pan again retries.
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-busy={loading}
        title={label}
        onClick={() => void open()}
        className={styles.trigger}
      >
        <svg
          aria-hidden
          viewBox="4 4 16 16"
          fill="none"
          stroke="currentColor"
          className={styles.pan}
        >
          <g transform="rotate(45 12 12)">
            <path
              d="M4.6 8.6C.2 8 .2 16 4.6 15.4M19.4 8.6c4.4-.6 4.4 7.4 0 6.8"
              strokeWidth="1.4"
              strokeLinecap="round"
              className={styles.handles}
            />
            <circle
              cx="12"
              cy="12"
              r="7.3"
              fill="currentColor"
              strokeWidth="1.4"
              className={styles.floor}
            />
            <circle cx="12" cy="12" r="5" strokeWidth="0.7" opacity="0.6" />
          </g>
        </svg>
      </button>
      {/* The button sits in a paragraph, which cannot hold a dialog. */}
      {game ? createPortal(game, document.body) : null}
    </>
  );
}
