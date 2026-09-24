import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { StaticPathname } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NightBand } from "./night-band";

/**
 * A short full-screen message after following a link from an email: what
 * happened, and where to go next.
 */
export function Outcome({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: { label: string; href: StaticPathname };
}) {
  const t = useTranslations("Outcome");
  return (
    <NightBand as="div">
      <div className="max-w-page px-gutter mx-auto flex min-h-[min(44rem,88svh)] flex-col justify-center pt-[calc(var(--header-height)+2rem)] pb-20">
        <span className="bg-sky/15 text-sky grid size-14 place-items-center rounded-full">
          <Icon aria-hidden className="size-7" />
        </span>
        <h1 className="type-display text-display-md mt-8 max-w-[20ch] text-white">
          {title}
        </h1>
        <p className="text-lead mt-5 max-w-xl text-white/80">{body}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {action ? (
            <Button asChild variant="sky" size="lg">
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ) : null}
          <Button asChild variant="outline-light" size="lg">
            <Link href="/">{t("home")}</Link>
          </Button>
        </div>
      </div>
    </NightBand>
  );
}
