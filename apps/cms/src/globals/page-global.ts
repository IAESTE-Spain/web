import type { Field, GlobalConfig } from "payload";

import type { TrackedField } from "../lib/completeness";
import { hiddenFromCommitteeEditors } from "../access/committee";
import {
  editorsAndAdministrators,
  publishedGlobalOrEditors,
} from "../access/roles";
import { completenessField } from "../fields/completeness";
import { seoField } from "../fields/seo";
import { revalidateGlobalChange } from "../hooks/revalidate";
import { globalPreview } from "../lib/preview";

interface PageGlobalOptions {
  slug: string;
  label: string;
  description: string;
  /** Tabs of slots, in page order. */
  tabs: { label: string; fields: Field[] }[];
  /** Localised texts shown in the per-language completeness panel. */
  tracked: TrackedField[];
}

/**
 * A fixed page of the public site. The layout is designed in code; this
 * global holds its editable slots. Changes are drafts until published, so a
 * page can be reviewed in the preview before it goes live.
 */
export function pageGlobal({
  slug,
  label,
  description,
  tabs,
  tracked,
}: PageGlobalOptions): GlobalConfig {
  return {
    slug,
    label,
    admin: {
      group: "Páginas",
      description,
      hidden: hiddenFromCommitteeEditors,
      ...globalPreview(slug),
    },
    access: {
      read: publishedGlobalOrEditors,
      update: editorsAndAdministrators,
      readVersions: editorsAndAdministrators,
    },
    versions: {
      max: 30,
      drafts: { autosave: { interval: 2000 } },
    },
    hooks: { afterChange: [revalidateGlobalChange] },
    fields: [
      completenessField(tracked),
      {
        type: "tabs",
        tabs: [...tabs, { label: "SEO", fields: [seoField()] }],
      },
    ],
  };
}
