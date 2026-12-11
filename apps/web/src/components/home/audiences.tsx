import { ArrowUpRightIcon } from "lucide-react";

import type { HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { Container } from "../sections/container";

/** One line with the ways in for those who are not students. */
export function Audiences({
  items,
  label,
}: {
  items: HomePage["audiences"]["items"];
  label: string;
}) {
  const others = items.filter((audience) => audience.key !== "students");
  if (others.length === 0) return null;
  return (
    <section aria-label={label}>
      <Container className="flex flex-col gap-x-8 gap-y-1 py-6 sm:flex-row sm:flex-wrap sm:items-center lg:py-7">
        <p className="text-ink-soft">{label}</p>
        <ul className="flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {others.map((audience) => (
            <li key={audience.key}>
              <SmartLink
                href={audience.href}
                data-track="cta-click"
                data-track-place="audiences"
                className="text-blue-strong inline-flex items-center gap-2 py-2 font-bold hover:underline hover:underline-offset-4"
              >
                {audience.cta ?? audience.title}
                <ArrowUpRightIcon aria-hidden className="size-4" />
              </SmartLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
