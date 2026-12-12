import type { FaqItem } from "@/lib/content";
import { FaqList } from "../content/faq-list";
import { Section, SectionHeading } from "./section";

export function FaqSection({
  title,
  items,
  id = "faq",
}: {
  title: string;
  items: Pick<FaqItem, "id" | "question" | "answer">[];
  id?: string;
}) {
  if (items.length === 0) return null;
  return (
    <Section tone="paper-deep" aria-labelledby={`${id}-title`}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
        <SectionHeading id={`${id}-title`} title={title} size="sm" />
        <FaqList items={items} />
      </div>
    </Section>
  );
}
