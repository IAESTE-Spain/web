import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { StaticPathname } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Actions } from "./actions";
import { Container } from "./container";
import { NightBand } from "./night-band";

/**
 * A short full-screen message for a link from an email: what it does or what
 * happened, and where to go next.
 */
export function Outcome({
  icon: Icon,
  title,
  body,
  action,
  children,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: { label: string; href: StaticPathname };
  /** Goes first in the row of buttons, such as a form with its own button. */
  children?: ReactNode;
}) {
  const t = useTranslations("Outcome");
  return (
    <NightBand as="div">
      <Container className="flex min-h-[min(44rem,88svh)] flex-col justify-center pt-[calc(var(--header-height)+2rem)] pb-20">
        <span className="bg-sky/15 text-sky grid size-14 place-items-center rounded-full">
          <Icon aria-hidden className="size-7" />
        </span>
        <h1 className="type-statement text-display-sm lg:text-display-md mt-8 max-w-[20ch] text-white">
          {title}
        </h1>
        <p className="text-lead mt-5 max-w-xl font-light text-white/90 before:mb-5 before:block before:h-px before:w-16 before:bg-white/70">
          {body}
        </p>
        <Actions className="mt-9">
          {children}
          {action ? (
            <Button asChild size="lg">
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ) : null}
          <Button asChild variant="outline" size="lg">
            <Link href="/">{t("home")}</Link>
          </Button>
        </Actions>
      </Container>
    </NightBand>
  );
}
