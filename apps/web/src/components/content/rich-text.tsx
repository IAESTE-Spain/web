import Image from "next/image";

import { cn } from "@iaeste/ui/lib/utils";

import type { Inline, RichText as RichTextValue } from "@/lib/content";
import { SmartLink } from "./smart-link";

function InlineNodes({ nodes }: { nodes: Inline[] }) {
  return nodes.map((node, index) => {
    if (node.type === "link") {
      return (
        <SmartLink
          key={index}
          href={node.href}
          className="text-blue-strong decoration-blue-strong/40 hover:decoration-blue-strong on-night:text-sky on-night:decoration-sky/40 on-night:hover:decoration-sky font-semibold underline decoration-2 underline-offset-[0.2em] transition-colors"
        >
          {node.text}
        </SmartLink>
      );
    }
    let element: React.ReactNode = node.text;
    if (node.italic) element = <em>{element}</em>;
    if (node.bold) {
      element = (
        <strong className="text-ink on-night:text-white font-bold">
          {element}
        </strong>
      );
    }
    return <span key={index}>{element}</span>;
  });
}

/**
 * Renders content rich text with the site's reading typography. `size="lead"`
 * sets it larger, for short introductory copy.
 */
export function RichText({
  value,
  className,
  size = "body",
}: {
  value: RichTextValue;
  className?: string;
  size?: "body" | "lead";
}) {
  return (
    <div
      className={cn(
        "text-ink-soft on-night:text-white/80 max-w-prose [&>*+*]:mt-5",
        size === "lead" ? "text-lead" : "text-[1.0625rem] leading-relaxed",
        className,
      )}
    >
      {value.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className="whitespace-pre-line">
                <InlineNodes nodes={block.children} />
              </p>
            );
          case "heading":
            if (block.level === 2) {
              return (
                <h2
                  key={index}
                  className="type-display text-display-xs text-navy on-night:text-white pt-6"
                >
                  {block.text}
                </h2>
              );
            }
            return block.level === 3 ? (
              <h3
                key={index}
                className="text-navy on-night:text-white pt-3 text-lg font-bold"
              >
                {block.text}
              </h3>
            ) : (
              <h4
                key={index}
                className="text-ink on-night:text-white pt-2 font-bold"
              >
                {block.text}
              </h4>
            );
          case "rule":
            return (
              <hr
                key={index}
                className="border-ink/15 on-night:border-white/20 my-10"
              />
            );
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag
                key={index}
                className={cn(
                  "space-y-3 pl-0",
                  block.ordered ? "list-decimal pl-5" : "list-none",
                )}
              >
                {block.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className={cn(
                      !block.ordered &&
                        "before:bg-blue on-night:before:bg-sky relative pl-6 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-3",
                    )}
                  >
                    <InlineNodes nodes={item} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "quote":
            return (
              <blockquote
                key={index}
                className="type-statement border-navy text-display-xs text-navy on-night:border-sky on-night:text-white border-t-2 pt-5"
              >
                <p>{block.text}</p>
                {block.cite ? (
                  <footer className="text-ink-soft on-night:text-white/70 mt-3 font-sans text-sm font-semibold tracking-normal normal-case">
                    {block.cite}
                  </footer>
                ) : null}
              </blockquote>
            );
          case "image":
            return (
              <figure key={index}>
                <Image
                  src={block.image.url}
                  alt={block.image.alt}
                  width={block.image.width}
                  height={block.image.height}
                  sizes="(min-width: 768px) 42rem, 100vw"
                  className="h-auto w-full rounded-lg"
                />
                {block.caption ? (
                  <figcaption className="text-ink-soft on-night:text-white/70 mt-2 text-sm">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
        }
      })}
    </div>
  );
}
