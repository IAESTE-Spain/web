import { PlusIcon } from "lucide-react";

import type { FaqItem } from "@/lib/content";
import { RichText } from "./rich-text";

/** Questions as native disclosure widgets: keyboard and search friendly. */
export function FaqList({
  items,
}: {
  items: Pick<FaqItem, "id" | "question" | "answer">[];
}) {
  return (
    <div className="border-ink/15 border-t">
      {items.map((item) => (
        <details
          key={item.id}
          data-track="faq-open"
          data-track-question={item.question}
          className="group border-ink/15 border-b [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="text-navy hover:text-blue-strong flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-bold transition-colors">
            {item.question}
            <PlusIcon
              aria-hidden
              className="mt-1 size-5 shrink-0 transition-transform duration-300 ease-(--ease-out-expo) group-open:rotate-45"
            />
          </summary>
          <div className="pb-8">
            <RichText value={item.answer} />
          </div>
        </details>
      ))}
    </div>
  );
}
