import type { Inline, RichText } from "@/lib/content";

/** Characters that would otherwise start markdown syntax inside text. */
function escape(text: string): string {
  return text.replace(/([\\`*_[\]<>])/g, "\\$1");
}

function inline(nodes: Inline[], resolveHref: (href: string) => string) {
  return nodes
    .map((node) => {
      if (node.type === "link") {
        return `[${escape(node.text)}](${resolveHref(node.href)})`;
      }
      let text = escape(node.text);
      if (node.bold) text = `**${text}**`;
      if (node.italic) text = `_${text}_`;
      return text;
    })
    .join("");
}

/** Converts rich text blocks to CommonMark. */
export function richTextToMarkdown(
  value: RichText,
  resolveHref: (href: string) => string = (href) => href,
): string {
  return value
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          return inline(block.children, resolveHref);
        case "heading":
          return `${"#".repeat(block.level)} ${escape(block.text)}`;
        case "list":
          return block.items
            .map(
              (item, index) =>
                `${block.ordered ? `${index + 1}.` : "-"} ${inline(item, resolveHref)}`,
            )
            .join("\n");
        case "quote": {
          const cite = block.cite ? `\n>\n> — ${escape(block.cite)}` : "";
          return `> ${escape(block.text)}${cite}`;
        }
        case "rule":
          return "---";
        case "image": {
          const image = `![${escape(block.image.alt)}](${resolveHref(block.image.url)})`;
          return block.caption
            ? `${image}\n\n_${escape(block.caption)}_`
            : image;
        }
      }
    })
    .join("\n\n");
}
