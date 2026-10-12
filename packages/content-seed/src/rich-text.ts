/**
 * Minimal Lexical documents for seed data, in the shape the editor stores:
 * paragraphs, h2–h4 headings and bulleted lists of plain text.
 */

const blockBase = {
  version: 1,
  direction: "ltr" as const,
  format: "" as const,
  indent: 0,
};

function text(value: string) {
  return {
    type: "text",
    version: 1,
    text: value,
    format: 0,
    style: "",
    mode: "normal",
    detail: 0,
  };
}

export function p(value: string) {
  return {
    ...blockBase,
    type: "paragraph",
    textFormat: 0,
    textStyle: "",
    children: [text(value)],
  };
}

export function h(tag: "h2" | "h3" | "h4", value: string) {
  return { ...blockBase, type: "heading", tag, children: [text(value)] };
}

export function ul(items: string[]) {
  return {
    ...blockBase,
    type: "list",
    listType: "bullet",
    start: 1,
    tag: "ul",
    children: items.map((item, index) => ({
      ...blockBase,
      type: "listitem",
      value: index + 1,
      children: [text(item)],
    })),
  };
}

type Block =
  ReturnType<typeof p> | ReturnType<typeof h> | ReturnType<typeof ul>;

export function richText(...children: Block[]) {
  return {
    root: { ...blockBase, type: "root", children },
  };
}

export function paragraphs(...texts: string[]) {
  return richText(...texts.map(p));
}
