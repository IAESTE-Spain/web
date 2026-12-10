const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;

/** Text with its markdown links (`[label](https://...)`) as anchors that open in a new tab. */
export function inlineWithLinks(text: string) {
  const parts: (string | { label: string; href: string })[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    const index = match.index;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1] && match[2]) {
      parts.push({ label: match[1], href: match[2] });
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <a
        key={i}
        href={part.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-strong hover:text-navy font-medium underline underline-offset-2"
      >
        {part.label}
      </a>
    ),
  );
}
