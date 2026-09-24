import type { FaqItem } from "@/lib/content";
import { FaqList } from "../content/faq-list";

export function FaqSection({
  title,
  items,
  id = "faq",
}: {
  title: string;
  items: FaqItem[];
  id?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={`${id}-title`} className="bg-paper-deep">
      <div className="max-w-page px-gutter py-section mx-auto grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
        <h2
          id={`${id}-title`}
          className="type-display text-display-sm text-navy"
        >
          {title}
        </h2>
        <FaqList items={items} />
      </div>
    </section>
  );
}
