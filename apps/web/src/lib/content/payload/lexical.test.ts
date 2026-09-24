import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { LexicalNode } from "./wire";
import { lexicalToBlocks, textToBlocks } from "./lexical";

const ORIGIN = "https://cms.iaeste.test";

const text = (value: string, format = 0): LexicalNode => ({
  type: "text",
  text: value,
  format,
});

const doc = (...children: LexicalNode[]) => ({ root: { children } });

describe("lexicalToBlocks", () => {
  it("maps paragraphs with bold, italic and links", () => {
    const blocks = lexicalToBlocks(
      doc({
        type: "paragraph",
        children: [
          text("Plain "),
          text("bold", 1),
          text(" "),
          text("both", 3),
          { type: "linebreak" },
          {
            type: "link",
            fields: { url: "https://iaeste.org", newTab: true },
            children: [text("IAESTE", 2)],
          },
          {
            type: "autolink",
            fields: { url: "mailto:office@iaeste.es" },
            children: [text("office@iaeste.es")],
          },
        ],
      }),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      {
        type: "paragraph",
        children: [
          { type: "text", text: "Plain " },
          { type: "text", text: "bold", bold: true },
          { type: "text", text: " " },
          { type: "text", text: "both", bold: true, italic: true },
          { type: "text", text: "\n" },
          { type: "link", text: "IAESTE", href: "https://iaeste.org" },
          {
            type: "link",
            text: "office@iaeste.es",
            href: "mailto:office@iaeste.es",
          },
        ],
      },
    ]);
  });

  it("maps headings h2 to h4 and drops empty ones", () => {
    const blocks = lexicalToBlocks(
      doc(
        { type: "heading", tag: "h2", children: [text("Two")] },
        { type: "heading", tag: "h3", children: [text("Three")] },
        { type: "heading", tag: "h4", children: [text("Four")] },
        { type: "heading", tag: "h2", children: [] },
      ),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      { type: "heading", level: 2, text: "Two" },
      { type: "heading", level: 3, text: "Three" },
      { type: "heading", level: 4, text: "Four" },
    ]);
  });

  it("maps bullet and numbered lists, flattening nested lists", () => {
    const blocks = lexicalToBlocks(
      doc(
        {
          type: "list",
          listType: "bullet",
          tag: "ul",
          children: [
            { type: "listitem", children: [text("One")] },
            {
              type: "listitem",
              children: [
                {
                  type: "list",
                  listType: "bullet",
                  children: [{ type: "listitem", children: [text("Nested")] }],
                },
              ],
            },
          ],
        },
        {
          type: "list",
          listType: "number",
          tag: "ol",
          children: [{ type: "listitem", children: [text("First", 1)] }],
        },
      ),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      {
        type: "list",
        items: [
          [{ type: "text", text: "One" }],
          [{ type: "text", text: "Nested" }],
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [[{ type: "text", text: "First", bold: true }]],
      },
    ]);
  });

  it("maps quotes, horizontal rules and uploaded images", () => {
    const blocks = lexicalToBlocks(
      doc(
        { type: "quote", children: [text("A "), text("quote", 2)] },
        { type: "horizontalrule" },
        {
          type: "upload",
          relationTo: "media",
          value: {
            id: 4,
            alt: "Students in a lab",
            caption: "Valencia, 2025",
            url: "/api/media/file/lab.jpg",
            width: 3000,
            height: 2000,
            sizes: {
              wide: {
                url: "/api/media/file/lab-1600x1067.webp",
                width: 1600,
                height: 1067,
              },
            },
          },
        },
      ),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      { type: "quote", text: "A quote" },
      { type: "rule" },
      {
        type: "image",
        caption: "Valencia, 2025",
        image: {
          url: `${ORIGIN}/api/media/file/lab-1600x1067.webp`,
          width: 1600,
          height: 1067,
          alt: "Students in a lab",
          caption: "Valencia, 2025",
          sizes: {
            wide: {
              url: `${ORIGIN}/api/media/file/lab-1600x1067.webp`,
              width: 1600,
              height: 1067,
            },
          },
        },
      },
    ]);
  });

  it("drops empty paragraphs, unpopulated uploads and unknown nodes", () => {
    const blocks = lexicalToBlocks(
      doc(
        { type: "paragraph", children: [] },
        { type: "paragraph", children: [text("   ")] },
        { type: "upload", relationTo: "media", value: 12 },
        { type: "block", children: [text("Custom")] },
        { type: "paragraph", children: [text("Kept")] },
      ),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      { type: "paragraph", children: [{ type: "text", text: "Kept" }] },
    ]);
  });

  it("clamps deeper headings to h4 and reads ordered lists from the tag", () => {
    const blocks = lexicalToBlocks(
      doc(
        { type: "heading", tag: "h6", children: [text(" Six ")] },
        {
          type: "list",
          tag: "ol",
          children: [
            { type: "listitem", children: [text("  ")] },
            { type: "listitem", children: [text("Only")] },
          ],
        },
        { type: "list", listType: "bullet", children: [] },
      ),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      { type: "heading", level: 4, text: "Six" },
      {
        type: "list",
        ordered: true,
        items: [[{ type: "text", text: "Only" }]],
      },
    ]);
  });

  it("keeps the text of links without a URL and of unknown inline nodes", () => {
    const blocks = lexicalToBlocks(
      doc({
        type: "paragraph",
        children: [
          { type: "link", fields: {}, children: [text("no link", 1)] },
          { type: "mention", text: " @iaeste" },
          { type: "tab", text: "\t" },
        ],
      }),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      {
        type: "paragraph",
        children: [
          { type: "text", text: "no link", bold: true },
          { type: "text", text: " @iaeste" },
          { type: "text", text: "\t" },
        ],
      },
    ]);
  });

  it("maps images without a caption and ignores other upload collections", () => {
    const blocks = lexicalToBlocks(
      doc(
        {
          type: "upload",
          relationTo: "media",
          value: {
            id: 5,
            alt: "Logo",
            url: "/api/media/file/logo.png",
            width: 400,
            height: 200,
          },
        },
        {
          type: "upload",
          relationTo: "documents",
          value: {
            id: 6,
            alt: "PDF",
            url: "/api/documents/file/a.pdf",
            width: 1,
            height: 1,
          },
        },
      ),
      ORIGIN,
    );
    assert.deepEqual(blocks, [
      {
        type: "image",
        image: {
          url: `${ORIGIN}/api/media/file/logo.png`,
          width: 400,
          height: 200,
          alt: "Logo",
        },
      },
    ]);
  });

  it("returns no blocks for empty or missing documents", () => {
    assert.deepEqual(lexicalToBlocks(null, ORIGIN), []);
    assert.deepEqual(lexicalToBlocks({ root: null }, ORIGIN), []);
  });
});

describe("textToBlocks", () => {
  it("splits a textarea into paragraphs on blank lines", () => {
    assert.deepEqual(textToBlocks("One\nline\n\n  Two  \n\n"), [
      { type: "paragraph", children: [{ type: "text", text: "One\nline" }] },
      { type: "paragraph", children: [{ type: "text", text: "Two" }] },
    ]);
  });
});
