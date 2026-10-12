import { EyeIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { env } from "@iaeste/env/web";

import { RefreshOnSave } from "./refresh-on-save";

/**
 * Shown only in Draft Mode: says that the page shows unpublished changes,
 * offers a way out, and keeps the page in step with the editor.
 */
export async function PreviewBar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Preview" });
  return (
    <>
      <RefreshOnSave serverURL={env.CMS_PUBLIC_URL} />
      <aside
        aria-label={t("label")}
        className="bg-sky text-navy fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-xl px-5 py-3 text-sm shadow-lg"
      >
        <EyeIcon aria-hidden className="size-4 shrink-0" />
        <p className="min-w-0 flex-1">
          <strong className="font-bold">{t("label")}.</strong> {t("body")}
        </p>
        {/* A plain link: a prefetch would leave Draft Mode by itself. */}
        <a
          href={`/api/preview/disable?locale=${locale}`}
          className="decoration-navy/40 hover:decoration-navy font-bold underline underline-offset-4"
        >
          {t("exit")}
        </a>
      </aside>
    </>
  );
}
