import type { GroupField } from "payload";

import { richTextEditor } from "../lib/lexical";
import { pageGlobal } from "./page-global";

function legalDocument(name: string, label: string): GroupField {
  return {
    name,
    type: "group",
    label,
    fields: [
      {
        name: "title",
        type: "text",
        label: "Título",
        localized: true,
      },
      {
        name: "updatedOn",
        type: "date",
        label: "Última actualización",
        admin: { date: { pickerAppearance: "dayOnly" } },
      },
      {
        name: "body",
        type: "richText",
        label: "Texto",
        localized: true,
        editor: richTextEditor,
      },
    ],
  };
}

/**
 * Privacy policy and legal notice. The interest form links to the privacy
 * policy, so it must be published before the form goes live.
 */
export const Legal = pageGlobal({
  slug: "legal",
  label: "Textos legales",
  description: "Política de privacidad y aviso legal.",
  tracked: [
    { path: "privacy.body", label: "política de privacidad" },
    { path: "legalNotice.body", label: "aviso legal" },
  ],
  tabs: [
    {
      label: "Privacidad",
      fields: [legalDocument("privacy", "Política de privacidad")],
    },
    {
      label: "Aviso legal",
      fields: [legalDocument("legalNotice", "Aviso legal")],
    },
  ],
});
