import { CheckIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import type { Fee } from "@/lib/content";

/** The fee in large type, then what it covers and what it leaves out. */
export function CoconFee({ fee }: { fee: Fee }) {
  const t = useTranslations("CoCon.fee");
  const lists = [
    { key: "included", items: fee.included, Icon: CheckIcon },
    { key: "excluded", items: fee.excluded, Icon: XIcon },
  ] as const;

  return (
    <div>
      <p className="type-display text-display-md text-navy leading-none tracking-[-0.02em]">
        {fee.amount}
      </p>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {lists.map(({ key, items, Icon }) =>
          items.length > 0 ? (
            <div key={key}>
              <h3 className="text-xl font-semibold text-[var(--list-bullet-color,var(--navy))]">
                {t(key)}
              </h3>
              <ul className="divide-ink/12 border-ink/12 text-ink mt-3 divide-y border-y">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-2.5">
                    <Icon
                      aria-hidden
                      strokeWidth={2.25}
                      className={
                        key === "included"
                          ? "text-navy mt-0.5 size-5 shrink-0"
                          : "text-ink-soft mt-0.5 size-5 shrink-0"
                      }
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}
