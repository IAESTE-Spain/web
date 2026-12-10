import { inlineWithLinks } from "@/components/content/inline-links";

/** Plain text from a CMS textarea, one paragraph per blank-line-separated block. */
export function Paragraphs({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => (
      <p key={paragraph} className={className}>
        {inlineWithLinks(paragraph)}
      </p>
    ));
}
