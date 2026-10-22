import { useId } from "react";
import { useTranslations } from "next-intl";

import { fieldClassName, Input } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

import type { TextGroup } from "./post-url";
import type { FrameTextKey, TextKey } from "@/lib/posts/texts";
import type { PostTemplate } from "@/lib/posts/types";
import { Field } from "@/components/leads/fields";
import { FRAME_TEXTS, POST_TEXTS } from "@/lib/posts/texts";

type AnyTextKey =
  { [T in PostTemplate]: TextKey<T> }[PostTemplate] | FrameTextKey;

/** Longer texts get a text area across the form. */
const LONG = 100;

/**
 * An input per text of a group, filled with what the post shows. Emptying an
 * optional one takes it off the post; a required one falls back to its
 * default, which its placeholder shows.
 */
export function PostTexts({
  group,
  keys,
  values,
  defaults,
  onChange,
}: {
  group: TextGroup;
  keys: readonly string[];
  values: Record<string, string>;
  defaults: Record<string, string>;
  onChange: (key: string, value: string) => void;
}) {
  const t = useTranslations("BrandPosts");
  const id = useId();
  const spec: Record<string, { max: number; required?: true }> =
    group === "frame" ? FRAME_TEXTS : POST_TEXTS[group];

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {keys.map((key) => {
        const field = spec[key];
        if (!field) return null;
        const inputId = `${id}-${key}`;
        const label = t(`texts.${key as AnyTextKey}`);
        const props = {
          id: inputId,
          value: values[key] ?? "",
          maxLength: field.max,
          placeholder: field.required ? defaults[key] : undefined,
          autoComplete: "off",
          onChange: (event: { target: { value: string } }) => {
            onChange(key, event.target.value);
          },
        };
        return (
          <Field
            key={key}
            id={inputId}
            className={field.max > LONG ? "sm:col-span-2" : undefined}
            label={
              field.required ? (
                label
              ) : (
                <>
                  {label}{" "}
                  <span className="text-ink-soft font-normal">
                    ({t("optional")})
                  </span>
                </>
              )
            }
          >
            {field.max > LONG ? (
              <textarea
                {...props}
                rows={3}
                className={cn(fieldClassName, "resize-y py-3 leading-relaxed")}
              />
            ) : (
              <Input {...props} />
            )}
          </Field>
        );
      })}
    </div>
  );
}
