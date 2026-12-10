import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { PaellaTrigger } from "./trigger";

const DOT = "·";

/**
 * The event's date and place. The dot between them is a pan that opens a
 * game. Editors write the line in the CMS, so it may have no dot.
 */
export async function Dateline({
  text,
  locale,
}: {
  text: string;
  locale: Locale;
}) {
  const dot = text.indexOf(DOT);
  if (dot === -1) return text;
  const t = await getTranslations({ locale, namespace: "CoConPaella" });
  return (
    <>
      {text.slice(0, dot)}
      <PaellaTrigger label={t("trigger")} locale={locale} />
      {text.slice(dot + DOT.length)}
    </>
  );
}
