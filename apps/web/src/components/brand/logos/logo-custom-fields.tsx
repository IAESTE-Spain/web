import type { ReactNode } from "react";
import { useId } from "react";
import { RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { Input } from "@iaeste/ui/components/input";

import type {
  CustomOptions,
  LogoCase,
  LogoOptions,
  LogoWeight,
} from "@/lib/brand/logo-options";
import { Field, NativeSelect } from "@/components/leads/fields";
import {
  changedOptions,
  logoCases,
  logoWeights,
  NAME_MAX,
  SIZE_RANGE,
  TRACKING_RANGE,
} from "@/lib/brand/logo-options";
import { Choices } from "../choices";

/** The options away from the standard, each marked when it differs from it. */
export function LogoCustomFields({
  options,
  update,
  reset,
}: {
  options: LogoOptions;
  update: (patch: Partial<CustomOptions>) => void;
  reset: () => void;
}) {
  const t = useTranslations("BrandLogos.generator");
  const id = useId();
  const changed = changedOptions(options);
  const label = (key: keyof CustomOptions, text: ReactNode) => (
    <span className="inline-flex items-center gap-2">
      {text}
      {changed.includes(key) ? (
        <span
          title={t("changed")}
          className="bg-blue inline-block size-2 rounded-full"
        >
          <span className="sr-only">({t("changed")})</span>
        </span>
      ) : null}
    </span>
  );
  const range = (
    key: "size" | "tracking",
    limits: { min: number; max: number },
  ) => (
    <Field id={`${id}-${key}`} label={label(key, t(key))}>
      <div className="flex items-center gap-3">
        <input
          id={`${id}-${key}`}
          type="range"
          min={limits.min}
          max={limits.max}
          step={5}
          value={options[key]}
          onChange={(event) => {
            update({ [key]: Number(event.target.value) });
          }}
          className="accent-navy h-2 min-w-0 flex-1 cursor-pointer"
        />
        <output
          htmlFor={`${id}-${key}`}
          className="text-ink w-14 text-right text-sm tabular-nums"
        >
          {t("percent", { value: options[key] })}
        </output>
      </div>
    </Field>
  );

  return (
    <div className="flex flex-col gap-6">
      <Field
        id={`${id}-line2`}
        label={label(
          "line2",
          <>
            {t("line2")}{" "}
            <span className="text-ink-soft font-normal">({t("optional")})</span>
          </>,
        )}
      >
        <Input
          id={`${id}-line2`}
          value={options.line2}
          maxLength={NAME_MAX}
          autoComplete="off"
          onChange={(event) => {
            update({ line2: event.target.value });
          }}
        />
      </Field>
      <Choices
        variant="segmented"
        name="position"
        legend={label("position", t("position.label"))}
        value={options.position}
        onChange={(position) => {
          update({ position });
        }}
        options={[
          { value: "below", label: t("position.below") },
          { value: "beside", label: t("position.beside") },
        ]}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${id}-case`} label={label("case", t("case.label"))}>
          <NativeSelect
            id={`${id}-case`}
            value={options.case}
            onChange={(event) => {
              update({ case: event.target.value as LogoCase });
            }}
          >
            {logoCases.map((value) => (
              <option key={value} value={value}>
                {t(`case.${value}`)}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field id={`${id}-weight`} label={label("weight", t("weight.label"))}>
          <NativeSelect
            id={`${id}-weight`}
            value={options.weight}
            onChange={(event) => {
              update({ weight: Number(event.target.value) as LogoWeight });
            }}
          >
            {logoWeights.map((value) => (
              <option key={value} value={value}>
                {t(`weight.${String(value) as "400" | "600" | "700"}`)}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      {range("size", SIZE_RANGE)}
      {range("tracking", TRACKING_RANGE)}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={reset}
      >
        <RotateCcwIcon aria-hidden />
        {t("reset")}
      </Button>
    </div>
  );
}
