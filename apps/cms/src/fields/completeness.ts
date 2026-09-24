import type { UIField } from "payload";

import type { TrackedField } from "../lib/completeness";

/**
 * Sidebar panel listing, per language, which of `fields` are still empty.
 * Pass the localised texts a reader would notice missing.
 */
export function completenessField(fields: TrackedField[]): UIField {
  return {
    name: "localeCompleteness",
    type: "ui",
    label: "Textos por idioma",
    admin: {
      position: "sidebar",
      custom: { fields },
      components: {
        Field: "/components/LocaleCompleteness#LocaleCompletenessField",
      },
    },
  };
}
