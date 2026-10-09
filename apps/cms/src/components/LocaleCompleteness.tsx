"use client";

import type { UIFieldClientComponent } from "payload";
import { useEffect, useState } from "react";
import { useConfig, useDocumentInfo } from "@payloadcms/ui";

import type { LocaleCompleteness, TrackedField } from "../lib/completeness";
import { computeCompleteness } from "../lib/completeness";

const LOCALE_LABELS: Record<string, string> = {
  es: "Español",
  en: "Inglés",
  ca: "Catalán",
};

interface CustomProps {
  fields?: TrackedField[];
}

/**
 * Sidebar panel on edit views: how many of the page's texts are written in
 * each language. English and Catalan fall back to Spanish on the site, so
 * a gap in either is not an error, just a sign that page is partly Spanish.
 * It reads the last saved version, so it updates after each save.
 */
export const LocaleCompletenessField: UIFieldClientComponent = ({ field }) => {
  const custom = (field.admin.custom ?? {}) as CustomProps;
  const tracked = custom.fields ?? [];
  const { id, collectionSlug, globalSlug, lastUpdateTime } = useDocumentInfo();
  const { config } = useConfig();
  const [results, setResults] = useState<LocaleCompleteness[] | null>(null);

  const locales =
    config.localization === false
      ? []
      : config.localization.locales.map((locale) => locale.code);

  const base = `${config.serverURL}${config.routes.api}`;
  const url = globalSlug
    ? `${base}/globals/${globalSlug}`
    : collectionSlug && id !== undefined
      ? `${base}/${collectionSlug}/${String(id)}`
      : null;

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();

    fetch(`${url}?locale=all&draft=true&depth=0`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((doc: unknown) => {
        setResults(doc ? computeCompleteness(doc, tracked, locales) : null);
      })
      .catch(() => {
        // Aborted or offline: keep whatever was shown before.
      });

    return () => {
      controller.abort();
    };
    // `tracked` and `locales` come from static config.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, lastUpdateTime]);

  return (
    <div className="locale-completeness">
      <p className="locale-completeness__title">Textos por idioma</p>
      {!url ? (
        <p className="locale-completeness__hint">
          Guarda el documento para ver qué falta en cada idioma.
        </p>
      ) : !results ? (
        <p className="locale-completeness__hint">Calculando…</p>
      ) : (
        <ul className="locale-completeness__list">
          {results.map((result) => (
            <li key={result.locale}>
              <div className="locale-completeness__row">
                <span>{LOCALE_LABELS[result.locale] ?? result.locale}</span>
                <span
                  className={
                    result.missing.length === 0
                      ? "locale-completeness__count locale-completeness__count--done"
                      : "locale-completeness__count"
                  }
                >
                  {result.filled}/{result.total}
                </span>
              </div>
              {result.missing.length > 0 && (
                <p className="locale-completeness__missing">
                  Falta: {result.missing.join(", ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="locale-completeness__hint">
        Lo que falte en inglés se muestra en español.
      </p>
    </div>
  );
};
