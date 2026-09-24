import type { Field } from "payload";
import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  ItalicFeature,
  lexicalEditor,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
  UploadFeature,
} from "@payloadcms/richtext-lexical";

const UNSAFE_URL = /^\s*(?:javascript|vbscript|data):/i;

function rejectUnsafeUrl(value: unknown): string | true {
  if (typeof value === "string" && UNSAFE_URL.test(value)) {
    return "Este tipo de enlace no está permitido.";
  }
  return true;
}

/**
 * The only rich-text configuration in the CMS. It enables exactly what the
 * public site renders: paragraphs, h2–h4, bold, italic, lists, links,
 * blockquotes, uploaded images and horizontal rules. No raw HTML, embeds or
 * custom blocks. Adding a feature here means adding its renderer to
 * `apps/web` in the same change.
 */
export const richTextEditor: ReturnType<typeof lexicalEditor> = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ["h2", "h3", "h4"] }),
    BoldFeature(),
    ItalicFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    LinkFeature({
      // Links point at URLs. Internal pages are linked by their public URL.
      enabledCollections: [],
      fields: ({ defaultFields }) =>
        defaultFields.map((field): Field => {
          if ("name" in field && field.name === "url") {
            return { ...field, validate: rejectUnsafeUrl } as Field;
          }
          return field as Field;
        }),
    }),
    BlockquoteFeature(),
    UploadFeature({ collections: { media: { fields: [] } } }),
    HorizontalRuleFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
});
