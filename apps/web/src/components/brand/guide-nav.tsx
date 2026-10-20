import { Button } from "@iaeste/ui/components/button";

/**
 * Jump links to the sections of the brand page. `pills` is the row in the
 * hero for phones and tablets, which scrolls sideways instead of wrapping;
 * `aside` is the list that stays in view beside the page on large screens.
 */
export function GuideNav({
  label,
  items,
  variant,
}: {
  label: string;
  items: { id: string; title: string }[];
  variant: "pills" | "aside";
}) {
  if (variant === "pills") {
    return (
      <nav aria-label={label} className="-mx-gutter lg:hidden">
        <ul className="px-gutter flex [scrollbar-width:none] gap-2 overflow-x-auto pb-1">
          {items.map((item) => (
            <li key={item.id}>
              <Button asChild variant="outline" size="sm">
                <a href={`#${item.id}`}>{item.title}</a>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    );
  }
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="border-line sticky top-[calc(var(--header-height)+2.5rem)] flex flex-col border-l">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-ink-soft hover:text-navy hover:border-navy -ml-px block border-l border-transparent py-1.5 pl-4 text-sm font-medium transition-colors"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
