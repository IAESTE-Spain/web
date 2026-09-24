/**
 * Minimal Lexical documents for seed data: plain paragraphs only, in the
 * shape the editor stores.
 */
export function paragraphs(...texts: string[]) {
  return {
    root: {
      type: "root",
      version: 1,
      direction: "ltr" as const,
      format: "" as const,
      indent: 0,
      children: texts.map((text) => ({
        type: "paragraph",
        version: 1,
        direction: "ltr" as const,
        format: "" as const,
        indent: 0,
        textFormat: 0,
        textStyle: "",
        children: [
          {
            type: "text",
            version: 1,
            text,
            format: 0,
            style: "",
            mode: "normal",
            detail: 0,
          },
        ],
      })),
    },
  };
}
