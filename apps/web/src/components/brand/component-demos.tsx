import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  SearchIcon,
} from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import type { ComponentDemoKey } from "@iaeste/content-seed/brand-components";
import { Badge } from "@iaeste/ui/components/badge";
import { Button } from "@iaeste/ui/components/button";
import { Card, CardDescription, CardTitle } from "@iaeste/ui/components/card";
import { Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import { Link } from "@/i18n/navigation";
import { describedBy, Field, NativeSelect } from "../leads/fields";
import { SectionHeading } from "../sections/section";

/** The style of a link in rich text (`content/rich-text.tsx`). */
const textLink =
  "text-blue-strong decoration-blue-strong/40 hover:decoration-blue-strong on-night:text-sky on-night:decoration-sky/40 on-night:hover:decoration-sky font-semibold underline decoration-2 underline-offset-[0.2em] transition-colors";

/** The surface a demo sits on: a paper-deep section, or a night band. */
function Stage({
  tone = "paper",
  className,
  children,
}: {
  tone?: "paper" | "night";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl p-5 sm:p-8",
        tone === "paper" ? "bg-paper-deep" : "on-night bg-night",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="text-ink-soft mt-2.5 text-sm">{children}</p>;
}

function SurfacesDemo() {
  const t = useTranslations("BrandComponents");
  const panes = [
    { tone: "paper", label: t("surfaces.light") },
    { tone: "night", label: t("surfaces.night") },
  ] as const;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {panes.map(({ tone, label }) => (
        <div key={tone}>
          <div
            className={cn(
              "flex h-full flex-col rounded-xl p-6 sm:p-8",
              tone === "paper"
                ? "bg-paper border-line border"
                : "on-night bg-night",
            )}
          >
            <SectionHeading
              as="h4"
              size="sm"
              eyebrow={t("sample.eyebrow")}
              title={t("sample.title")}
            >
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">
                  {t("sample.primary")}
                  <ArrowRightIcon />
                </Button>
                <Badge variant="outline">{t("sample.tag")}</Badge>
              </div>
            </SectionHeading>
          </div>
          <Caption>{label}</Caption>
        </div>
      ))}
    </div>
  );
}

function HeadingsDemo() {
  const t = useTranslations("BrandComponents.sample");
  return (
    <Stage>
      <SectionHeading
        as="h4"
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("lead")}
      />
    </Stage>
  );
}

function ButtonsDemo() {
  const t = useTranslations("BrandComponents");
  const buttons = [
    {
      key: "primary",
      button: (
        <Button>
          {t("sample.primary")}
          <ArrowRightIcon />
        </Button>
      ),
    },
    {
      key: "outline",
      button: <Button variant="outline">{t("sample.secondary")}</Button>,
    },
    {
      key: "ghost",
      button: <Button variant="ghost">{t("sample.ghost")}</Button>,
    },
    {
      key: "disabled",
      button: <Button disabled>{t("sample.busy")}</Button>,
    },
  ] as const;
  return (
    <Stage>
      <ul className="flex flex-wrap gap-x-6 gap-y-6">
        {buttons.map(({ key, button }) => (
          <li key={key} className="flex flex-col items-start">
            {button}
            <Caption>{t(`buttonKinds.${key}`)}</Caption>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

function LinksDemo() {
  const t = useTranslations("BrandComponents");
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {(["paper", "night"] as const).map((tone) => (
        <Stage key={tone} tone={tone} className="sm:p-6">
          <p className="max-w-prose">
            {t.rich("link", {
              link: (chunks) => (
                <Link href="/students" className={textLink}>
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </Stage>
      ))}
    </div>
  );
}

function BadgesDemo() {
  const t = useTranslations("BrandComponents.post");
  const format = useFormatter();
  const date = "2026-02-16";
  return (
    <Stage>
      <div className="text-ink-soft flex flex-wrap items-center gap-3 text-sm">
        <time dateTime={date} className="tabular">
          {format.dateTime(new Date(date), { dateStyle: "long" })}
        </time>
        <Badge>IAESTE Valencia</Badge>
        <Badge variant="outline">{t("tagA")}</Badge>
        <Badge variant="outline">{t("tagB")}</Badge>
      </div>
      <p className="text-ink mt-3 text-xl leading-snug font-bold">
        {t("title")}
      </p>
    </Stage>
  );
}

function CardsDemo() {
  const t = useTranslations("BrandComponents.cards");
  const cards = [
    { key: "students", href: "/students", tone: "night" },
    { key: "companies", href: "/companies", tone: "paper" },
  ] as const;
  return (
    <Stage>
      <ul className="grid gap-4 sm:grid-cols-2">
        {cards.map(({ key, href, tone }) => (
          <li key={key}>
            <Card tone={tone} interactive className="group h-full">
              <CardTitle>{t(`${key}Title`)}</CardTitle>
              <CardDescription>{t(`${key}Body`)}</CardDescription>
              <Link
                href={href}
                className="text-navy on-night:text-sky mt-auto inline-flex items-center gap-2 pt-4 font-bold after:absolute after:inset-0 after:rounded-xl"
              >
                {t(`${key}Cta`)}
                <ArrowUpRightIcon
                  aria-hidden
                  className="size-4 transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

function FieldsDemo() {
  const t = useTranslations("BrandComponents.fields");
  const id = "brand-demo";
  return (
    <Stage>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={`${id}-email`}
          label={t("email")}
          hint={t("emailHint")}
          className="sm:col-span-2"
        >
          <Input
            id={`${id}-email`}
            type="email"
            placeholder={t("emailPlaceholder")}
            aria-describedby={describedBy(`${id}-email`, { hint: true })}
          />
        </Field>
        <Field id={`${id}-year`} label={t("year")}>
          <NativeSelect id={`${id}-year`} required defaultValue="">
            <option value="" disabled>
              {t("yearPlaceholder")}
            </option>
            <option value="3">{t("yearOption")}</option>
          </NativeSelect>
        </Field>
        <Field id={`${id}-name`} label={t("name")} error={t("nameError")}>
          <Input
            id={`${id}-name`}
            aria-invalid
            aria-describedby={describedBy(`${id}-name`, {
              error: t("nameError"),
            })}
          />
        </Field>
      </div>
    </Stage>
  );
}

const icons = [
  { key: "arrowRight", name: "arrow-right", Icon: ArrowRightIcon },
  { key: "arrowUpRight", name: "arrow-up-right", Icon: ArrowUpRightIcon },
  { key: "arrowLeft", name: "arrow-left", Icon: ArrowLeftIcon },
  { key: "download", name: "download", Icon: DownloadIcon },
  { key: "mapPin", name: "map-pin", Icon: MapPinIcon },
  { key: "mail", name: "mail", Icon: MailIcon },
  { key: "search", name: "search", Icon: SearchIcon },
  { key: "menu", name: "menu", Icon: MenuIcon },
] as const satisfies readonly { key: string; name: string; Icon: LucideIcon }[];

function IconsDemo() {
  const t = useTranslations("BrandComponents.icons");
  return (
    <Stage>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {icons.map(({ key, name, Icon }) => (
          <li key={key} className="min-w-0">
            <span className="text-navy flex items-center gap-2 font-semibold">
              <Icon aria-hidden className="size-4 shrink-0" />
              <span className="text-sm">{t(key)}</span>
            </span>
            <span className="text-ink-soft mt-1 block font-mono text-xs">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

const radii = [
  { key: "fields", className: "rounded-md", size: "rounded-md · 10 px" },
  { key: "photos", className: "rounded-lg", size: "rounded-lg · 14 px" },
  { key: "cards", className: "rounded-xl", size: "rounded-xl · 20 px" },
  { key: "pills", className: "rounded-full", size: "rounded-full" },
] as const;

function CornersDemo() {
  const t = useTranslations("BrandComponents.corners");
  return (
    <Stage className="flex flex-col gap-8">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {radii.map(({ key, className, size }) => (
          <li key={key}>
            <div
              className={cn(
                "bg-card border-ink/15 h-16 border",
                className,
                key === "pills" && "h-11",
              )}
            />
            <p className="text-ink mt-2.5 text-sm font-semibold">{t(key)}</p>
            <p className="text-ink-soft font-mono text-xs">{size}</p>
          </li>
        ))}
      </ul>
      <ul className="grid grid-cols-2 gap-4">
        {(["rest", "hover"] as const).map((key) => (
          <li key={key}>
            <div
              className={cn(
                "bg-card h-20 rounded-xl",
                key === "rest" ? "shadow-soft" : "shadow-lift -translate-y-0.5",
              )}
            />
            <p className="text-ink mt-3 text-sm font-semibold">{t(key)}</p>
            <p className="text-ink-soft font-mono text-xs">
              {key === "rest" ? "shadow-soft" : "shadow-lift"}
            </p>
          </li>
        ))}
      </ul>
    </Stage>
  );
}

/** The live demo for each row of the components section. */
export const componentDemos: Record<ComponentDemoKey, () => ReactNode> = {
  surfaces: SurfacesDemo,
  headings: HeadingsDemo,
  buttons: ButtonsDemo,
  links: LinksDemo,
  badges: BadgesDemo,
  cards: CardsDemo,
  fields: FieldsDemo,
  icons: IconsDemo,
  corners: CornersDemo,
};
