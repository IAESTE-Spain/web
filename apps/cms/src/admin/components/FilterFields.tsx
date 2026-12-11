"use client";

import type { OptionObject } from "payload";
import { DatePicker, FieldLabel, SelectInput, TextInput } from "@payloadcms/ui";

import { leadInterests, studyYears } from "@iaeste/validators/lead";
import { leadStatuses } from "@iaeste/validators/lead-admin";
import { locales } from "@iaeste/validators/locale";

import type { FilterValues } from "../filters";
import type { CommitteeOption } from "../leads/committees";
import {
  interestLabels,
  leadStatusLabels,
  localeLabels,
  studyYearLabels,
} from "../labels";

const options = <T extends string>(
  values: readonly T[],
  labels: Record<T, string>,
): OptionObject[] => values.map((value) => ({ value, label: labels[value] }));

const statusOptions = options(leadStatuses, leadStatusLabels);
const interestOptions = options(leadInterests, interestLabels);
const studyYearOptions = options(studyYears, studyYearLabels);
const localeOptions = options(locales, localeLabels);

type ListKey = "status" | "interest" | "studyYear" | "locale" | "committee";
type TextKey = "q" | "university" | "degree";
type DateKey = "createdFrom" | "createdTo";

function selected(value: unknown): string[] {
  const list = Array.isArray(value) ? value : value ? [value] : [];
  return list
    .map((option: unknown) =>
      typeof option === "object" && option !== null && "value" in option
        ? String(option.value)
        : "",
    )
    .filter(Boolean);
}

/** A `Date` from the picker as the API's `YYYY-MM-DD`, in local time. */
function toIsoDay(date: Date | null | undefined): string {
  if (!date || Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function fromIsoDay(day: string): Date | undefined {
  if (!day) return undefined;
  const [year, month, date] = day.split("-").map(Number);
  if (!year || !month || !date) return undefined;
  return new Date(year, month - 1, date);
}

interface FilterFieldsProps {
  values: FilterValues;
  onChange: (values: FilterValues) => void;
  /** Leads can be filtered by status; broadcasts always go to confirmed. */
  showStatus?: boolean;
  /** Committees to filter by. Left out for a committee editor. */
  committees?: CommitteeOption[];
  /** Prefix for field ids, so two forms on one page do not clash. */
  idPrefix: string;
}

/**
 * The segment filters, built from Payload's own inputs. Shared by the leads
 * table and the broadcast audience so both mean the same thing.
 */
export function FilterFields({
  values,
  onChange,
  showStatus = true,
  committees,
  idPrefix,
}: FilterFieldsProps) {
  const setList = (key: ListKey) => (value: unknown) => {
    onChange({ ...values, [key]: selected(value) });
  };
  const setText = (key: TextKey) => (event: { target: { value: string } }) => {
    onChange({ ...values, [key]: event.target.value });
  };
  const setDate = (key: DateKey) => (date: Date | null | undefined) => {
    onChange({ ...values, [key]: toIsoDay(date) });
  };

  const text = (key: TextKey, label: string, placeholder?: string) => (
    <TextInput
      path={`${idPrefix}-${key}`}
      label={label}
      value={values[key]}
      onChange={setText(key)}
      {...(placeholder ? { placeholder } : {})}
    />
  );

  const list = (key: ListKey, label: string, choices: OptionObject[]) => (
    <SelectInput
      name={`${idPrefix}-${key}`}
      path={`${idPrefix}-${key}`}
      label={label}
      hasMany
      isClearable
      options={choices}
      value={values[key]}
      onChange={setList(key)}
      placeholder="Cualquiera"
    />
  );

  const date = (key: DateKey, label: string) => (
    <div className="field-type date iaeste-filters__date">
      <FieldLabel label={label} htmlFor={`field-${idPrefix}-${key}`} />
      <DatePicker
        // `id` would land on the wrapper; the label needs it on the input.
        overrides={{ id: `field-${idPrefix}-${key}` }}
        pickerAppearance="dayOnly"
        displayFormat="d MMM yyyy"
        placeholder="Elige una fecha"
        value={fromIsoDay(values[key])}
        onChange={setDate(key)}
      />
    </div>
  );

  return (
    <div className="iaeste-filters__grid">
      {text("q", "Buscar", "Nombre o email")}
      {showStatus ? list("status", "Newsletter", statusOptions) : null}
      {list("interest", "Interés", interestOptions)}
      {committees ? list("committee", "Comité", committees) : null}
      {text("university", "Universidad")}
      {text("degree", "Titulación")}
      {list("studyYear", "Curso", studyYearOptions)}
      {list("locale", "Idioma", localeOptions)}
      {date("createdFrom", "Desde")}
      {date("createdTo", "Hasta")}
    </div>
  );
}
