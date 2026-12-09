import type { Locale } from "@iaeste/validators/locale";

import { renderStaticPage } from "@/lib/markdown/render";
import { coconSummary } from "./content";
import { coconUrl } from "./site";

export async function renderCoconMarkdown(locale: Locale): Promise<string> {
  return renderStaticPage(
    "cocon",
    await coconSummary(locale),
    locale,
    coconUrl,
  );
}
