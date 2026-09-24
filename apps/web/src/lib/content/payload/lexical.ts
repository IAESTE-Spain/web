import type { Block, Inline, RichText } from "../types";
import type { LexicalNode, Maybe, WireMedia, WireRichText } from "./wire";
import { mapMedia } from "./media";

/** Lexical text format bits (`lexical/TextFormatType`). */
const IS_BOLD = 1;
const IS_ITALIC = 1 << 1;

function formatBits(format: LexicalNode["format"]): number {
  return typeof format === "number" ? format : 0;
}

function text(node: LexicalNode): string {
  if (node.type === "linebreak") return "\n";
  if (typeof node.text === "string") return node.text;
  return (node.children ?? []).map(text).join("");
}

function inlines(nodes: LexicalNode[] = []): Inline[] {
  const result: Inline[] = [];
  for (const node of nodes) {
    switch (node.type) {
      case "text":
      case "tab": {
        const bits = formatBits(node.format);
        result.push({
          type: "text",
          text: node.text ?? "",
          ...(bits & IS_BOLD ? { bold: true } : {}),
          ...(bits & IS_ITALIC ? { italic: true } : {}),
        });
        break;
      }
      case "linebreak":
        result.push({ type: "text", text: "\n" });
        break;
      case "link":
      case "autolink": {
        const href = node.fields?.url ?? "";
        const label = text(node);
        if (href) result.push({ type: "link", text: label, href });
        else result.push(...inlines(node.children));
        break;
      }
      default:
        // Unknown inline nodes keep their text.
        if (node.children) result.push(...inlines(node.children));
        else if (node.text) result.push({ type: "text", text: node.text });
    }
  }
  return result;
}

const isBlank = (children: Inline[]) =>
  children.every((child) => child.text.trim() === "");

/** List items, with nested lists flattened into their parent. */
function listItems(list: LexicalNode): Inline[][] {
  const items: Inline[][] = [];
  for (const item of list.children ?? []) {
    const nested = (item.children ?? []).filter((c) => c.type === "list");
    const own = inlines((item.children ?? []).filter((c) => c.type !== "list"));
    if (!isBlank(own)) items.push(own);
    for (const child of nested) items.push(...listItems(child));
  }
  return items;
}

function headingLevel(tag: string | undefined): 2 | 3 | 4 {
  if (tag === "h3") return 3;
  if (tag === "h4" || tag === "h5" || tag === "h6") return 4;
  return 2;
}

function block(node: LexicalNode, mediaOrigin: string): Block | null {
  switch (node.type) {
    case "paragraph": {
      const children = inlines(node.children);
      return isBlank(children) ? null : { type: "paragraph", children };
    }
    case "heading": {
      const value = text(node).trim();
      return value
        ? { type: "heading", level: headingLevel(node.tag), text: value }
        : null;
    }
    case "list": {
      const items = listItems(node);
      if (items.length === 0) return null;
      return node.listType === "number" || node.tag === "ol"
        ? { type: "list", ordered: true, items }
        : { type: "list", items };
    }
    case "quote": {
      const value = text(node).trim();
      return value ? { type: "quote", text: value } : null;
    }
    case "upload": {
      if (node.relationTo && node.relationTo !== "media") return null;
      const image = mapMedia(node.value as Maybe<WireMedia>, mediaOrigin);
      if (!image) return null;
      return image.caption
        ? { type: "image", image, caption: image.caption }
        : { type: "image", image };
    }
    case "horizontalrule":
      return { type: "rule" };
    default:
      return null;
  }
}

/**
 * Converts a Lexical document from the CMS editor (`apps/cms/src/lib/
 * lexical.ts`: paragraphs, h2–h4, bold, italic, lists, links, quotes,
 * uploads, horizontal rules) to the site's rich-text blocks. Empty
 * paragraphs, unpopulated uploads and unknown nodes are dropped.
 */
export function lexicalToBlocks(
  value: Maybe<WireRichText>,
  mediaOrigin: string,
): RichText {
  const nodes = value?.root?.children ?? [];
  return nodes
    .map((node) => block(node, mediaOrigin))
    .filter((node): node is Block => node !== null);
}

/** Plain paragraphs from a textarea: one per blank-line-separated block. */
export function textToBlocks(value: Maybe<string>): RichText {
  return (value ?? "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({
      type: "paragraph",
      children: [{ type: "text", text: part }],
    }));
}
