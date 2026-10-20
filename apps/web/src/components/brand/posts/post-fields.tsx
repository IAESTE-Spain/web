import type { ReactNode } from "react";
import { useId } from "react";
import { useTranslations } from "next-intl";

import { fieldClassName, Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import type { CountryOption } from "./countries";
import type { PostFields as Fields } from "./post-url";
import type { Media } from "@/lib/content";
import type { PostTemplate } from "@/lib/posts/types";
import { Field, NativeSelect } from "@/components/leads/fields";

export interface StudioOption {
  slug: string;
  label: string;
  /** What the `photo` background shows. */
  photo?: Media;
}

export interface StudioLists {
  experiences: (StudioOption & { hasQuote: boolean })[];
  events: StudioOption[];
  countries: CountryOption[];
}

/** `typed` marks a change from typing, which the preview waits on. */
export type UpdateFields = (patch: Partial<Fields>, typed?: boolean) => void;

const Empty = ({ children }: { children: string }) => (
  <p className="border-line text-ink-soft rounded-md border border-dashed p-4 text-sm">
    {children}
  </p>
);

/** The inputs one template needs. */
export function PostFields({
  template,
  fields,
  update,
  lists,
}: {
  template: PostTemplate;
  fields: Fields;
  update: UpdateFields;
  lists: StudioLists;
}) {
  const t = useTranslations("BrandPosts");
  const id = useId();
  const optional = (label: string) => (
    <>
      {label}{" "}
      <span className="text-ink-soft font-normal">({t("optional")})</span>
    </>
  );
  const text = (
    key: "quote" | "name" | "detail" | "discipline" | "duration" | "pay",
    max: number,
    label: ReactNode,
    placeholder?: string,
  ) => (
    <Field id={`${id}-${key}`} label={label}>
      <Input
        id={`${id}-${key}`}
        value={fields[key]}
        maxLength={max}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => {
          update({ [key]: event.target.value }, true);
        }}
      />
    </Field>
  );

  switch (template) {
    case "experience":
    case "event": {
      const list = template === "experience" ? lists.experiences : lists.events;
      if (list.length === 0) return <Empty>{t(`empty.${template}`)}</Empty>;
      return (
        <Field id={`${id}-${template}`} label={t(`fields.${template}`)}>
          <NativeSelect
            id={`${id}-${template}`}
            value={fields[template]}
            onChange={(event) => {
              update({ [template]: event.target.value });
            }}
          >
            {list.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.label}
              </option>
            ))}
          </NativeSelect>
        </Field>
      );
    }
    case "testimonial":
      return (
        <>
          <Field id={`${id}-source`} label={t("fields.source")}>
            <NativeSelect
              id={`${id}-source`}
              value={fields.source}
              onChange={(event) => {
                update({ source: event.target.value });
              }}
            >
              {lists.experiences
                .filter((e) => e.hasQuote)
                .map((e) => (
                  <option key={e.slug} value={e.slug}>
                    {e.label}
                  </option>
                ))}
              <option value="">{t("fields.ownQuote")}</option>
            </NativeSelect>
          </Field>
          {fields.source ? null : (
            <>
              <Field
                id={`${id}-quote`}
                label={t("fields.quote")}
                hint={t("fields.quoteHint")}
              >
                <textarea
                  id={`${id}-quote`}
                  aria-describedby={`${id}-quote-hint`}
                  value={fields.quote}
                  maxLength={300}
                  rows={4}
                  onChange={(event) => {
                    update({ quote: event.target.value }, true);
                  }}
                  className={cn(
                    fieldClassName,
                    "resize-y py-3 leading-relaxed",
                  )}
                />
              </Field>
              {text("name", 80, t("fields.name"))}
              {text(
                "detail",
                100,
                optional(t("fields.detail")),
                t("fields.detailPlaceholder"),
              )}
            </>
          )}
        </>
      );
    case "offer":
      return (
        <>
          {text(
            "discipline",
            90,
            t("fields.discipline"),
            t("fields.disciplinePlaceholder"),
          )}
          <Field id={`${id}-country`} label={t("fields.country")}>
            <NativeSelect
              id={`${id}-country`}
              value={fields.country}
              required
              onChange={(event) => {
                update({ country: event.target.value });
              }}
            >
              <option value="" disabled>
                {t("fields.countryPlaceholder")}
              </option>
              {lists.countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <div className="grid gap-6 sm:grid-cols-2">
            {text(
              "duration",
              40,
              optional(t("fields.duration")),
              t("fields.durationPlaceholder"),
            )}
            {text(
              "pay",
              40,
              optional(t("fields.pay")),
              t("fields.payPlaceholder"),
            )}
          </div>
          <Field id={`${id}-deadline`} label={optional(t("fields.deadline"))}>
            <Input
              id={`${id}-deadline`}
              type="date"
              value={fields.deadline}
              onChange={(event) => {
                update({ deadline: event.target.value }, true);
              }}
            />
          </Field>
        </>
      );
  }
}
