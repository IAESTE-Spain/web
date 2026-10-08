import type { Field, Tab } from "payload";

import type { TrackedField } from "../lib/completeness";
import { completenessField } from "./completeness";
import { seoField } from "./seo";

interface PageFieldsOptions {
  /** Tabs of slots, in page order. */
  tabs: Tab[];
  /** Localised texts shown in the per-language completeness panel. */
  tracked: TrackedField[];
}

/**
 * The edit view of a page of the public site: the per-language completeness
 * panel, the page's tabs of slots, and a closing SEO tab.
 */
export function pageFields({ tabs, tracked }: PageFieldsOptions): Field[] {
  return [
    completenessField(tracked),
    {
      type: "tabs",
      tabs: [...tabs, { label: "SEO", fields: [seoField()] }],
    },
  ];
}
