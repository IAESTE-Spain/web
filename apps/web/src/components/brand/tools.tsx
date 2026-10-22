import type { LucideIcon } from "lucide-react";
import {
  ArrowRightIcon,
  AwardIcon,
  PanelsTopLeftIcon,
  PenToolIcon,
  SmartphoneIcon,
} from "lucide-react";

import { Card, CardDescription, CardTitle } from "@iaeste/ui/components/card";

import type { BrandGuide } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { GuideSection } from "./guide-parts";

const tools: {
  key: keyof BrandGuide["tools"];
  href:
    | "/brand/posts"
    | "/brand/covers"
    | "/brand/logo-generator"
    | "/brand/certificate";
  icon: LucideIcon;
}[] = [
  { key: "posts", href: "/brand/posts", icon: SmartphoneIcon },
  { key: "covers", href: "/brand/covers", icon: PanelsTopLeftIcon },
  { key: "generator", href: "/brand/logo-generator", icon: PenToolIcon },
  { key: "certificate", href: "/brand/certificate", icon: AwardIcon },
];

/** The brand tools, one card each. The whole card is the link. */
export function ToolsSection({
  title,
  copy,
}: {
  title: string;
  copy: BrandGuide["tools"];
}) {
  return (
    <GuideSection id="tools" title={title}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {tools.map(({ key, href, icon: Icon }, index) => (
          <li key={key}>
            <Card
              tone={index === 0 ? "night" : "paper"}
              interactive
              className="group h-full"
            >
              <span className="bg-sky-tint text-navy on-night:bg-white/10 on-night:text-sky mb-2 grid size-11 place-items-center rounded-lg">
                <Icon aria-hidden className="size-5" />
              </span>
              <CardTitle>{copy[key].title}</CardTitle>
              <CardDescription>{copy[key].body}</CardDescription>
              <Link
                href={href}
                className="text-navy on-night:text-sky mt-auto inline-flex items-center gap-2 pt-4 font-bold after:absolute after:inset-0 after:rounded-xl"
              >
                {copy[key].cta}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-0.5"
                />
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </GuideSection>
  );
}
