"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useId, useMemo, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon, SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import type { PhoneCountry } from "@iaeste/validators/phone-countries";
import { fieldClassName, Input } from "@iaeste/ui/components/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@iaeste/ui/components/popover";
import { cn } from "@iaeste/ui/lib/utils";
import { defaultPhoneCountry } from "@iaeste/validators/lead-options";

import type { LeadFields } from "./lead-form-frame";
import { normalize } from "@/lib/text";
import { Field } from "./fields";

function Flag({ code }: { code: string }) {
  return (
    <>
      {/* A plain img: the flags are tiny SVGs, served one file each. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/flags/${code}.svg`}
        alt=""
        width={21}
        height={14}
        loading="lazy"
        className="h-3.5 w-[21px] shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_oklch(0.2_0.05_238/0.12)]"
      />
    </>
  );
}

/**
 * The countries matching a search: by name in the page's language or in
 * English, or by prefix when the search is a number. Names that start with
 * the search come first; for a number, the country whose prefix it is, the
 * main one where several share it.
 */
function filterCountries(
  countries: (PhoneCountry & { search: string[] })[],
  query: string,
): PhoneCountry[] {
  const wanted = normalize(query);
  if (!wanted) return countries;
  const digits = /^\+?[\d\s]+$/.test(wanted) ? wanted.replace(/\D/g, "") : "";
  if (digits) {
    const rank = (country: PhoneCountry) =>
      (country.callingCode === digits ? 0 : 2) + (country.main ? 0 : 1);
    return countries
      .filter((country) => country.callingCode.startsWith(digits))
      .sort((a, b) => rank(a) - rank(b));
  }
  const starts = countries.filter((country) =>
    country.search.some((name) => name.startsWith(wanted)),
  );
  const contains = countries.filter(
    (country) =>
      !starts.includes(country) &&
      (country.search.some((name) => name.includes(wanted)) ||
        country.code.toLowerCase() === wanted),
  );
  return [...starts, ...contains];
}

/**
 * The phone field of a lead form: a searchable country picker, sending
 * `phoneCountry`, and the number as dialled in that country, sending
 * `phone`. The schema's `withPhone` checks the pair. Any form inside
 * `LeadFormFrame` can show one.
 */
export function PhoneField({
  label,
  countries,
  fields: { values, errors, fieldId, control },
}: {
  label: ReactNode;
  /** From `phoneCountries`, in the page's language. */
  countries: PhoneCountry[];
  fields: LeadFields;
}) {
  const t = useTranslations("LeadForm");
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const picked = useRef(false);

  const [code, setCode] = useState(values.phoneCountry ?? defaultPhoneCountry);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const searchable = useMemo(
    () =>
      countries.map((country) => ({
        ...country,
        search: [normalize(country.name), normalize(country.englishName)],
      })),
    [countries],
  );
  const shown = useMemo(
    () => filterCountries(searchable, query),
    [searchable, query],
  );
  const selected = countries.find((country) => country.code === code);
  const optionId = (index: number) => `${listId}-${String(index)}`;
  const prefix = (country: PhoneCountry) =>
    t("phonePrefix", { code: country.callingCode });

  const openChange = (next: boolean) => {
    if (next) {
      setQuery("");
      setActive(
        Math.max(
          0,
          countries.findIndex((country) => country.code === code),
        ),
      );
    }
    setOpen(next);
  };

  const pick = (country: PhoneCountry | undefined) => {
    if (!country) return;
    setCode(country.code);
    picked.current = true;
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const last = shown.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      PageDown: Math.min(active + 8, last),
      PageUp: Math.max(active - 8, 0),
    };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key] ?? 0);
    } else if (event.key === "Enter") {
      // Picks the country instead of submitting the form.
      event.preventDefault();
      pick(shown[active]);
    }
  };

  return (
    <Field id={fieldId("phone")} label={label} error={errors.phone}>
      <div className="flex gap-2">
        <input type="hidden" name="phoneCountry" value={code} />
        <Popover open={open} onOpenChange={openChange}>
          <PopoverTrigger
            type="button"
            aria-label={
              selected
                ? t("phoneCountryButton", {
                    country: selected.name,
                    prefix: prefix(selected),
                  })
                : t("phoneCountry")
            }
            className={cn(
              fieldClassName,
              "flex h-12 w-auto shrink-0 cursor-pointer items-center gap-2 pr-3",
            )}
          >
            <Flag code={code} />
            <span className="tabular-nums">
              {selected ? prefix(selected) : null}
            </span>
            <ChevronDownIcon aria-hidden className="text-ink-soft size-4" />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            className="w-[min(20rem,calc(100vw-2rem))] p-0"
            onCloseAutoFocus={(event) => {
              if (!picked.current) return;
              picked.current = false;
              event.preventDefault();
              inputRef.current?.focus();
            }}
          >
            <div className="border-input flex items-center gap-2 border-b px-3">
              <SearchIcon aria-hidden className="text-ink-soft size-4" />
              <input
                role="combobox"
                aria-label={t("phoneCountrySearch")}
                aria-expanded
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={
                  shown.length > 0 ? optionId(active) : undefined
                }
                placeholder={t("phoneCountrySearch")}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                autoComplete="off"
                spellCheck={false}
                className="placeholder:text-ink-soft h-11 w-full bg-transparent text-base outline-none"
              />
            </div>
            <ul
              id={listId}
              role="listbox"
              aria-label={t("phoneCountry")}
              className="max-h-72 overflow-y-auto overscroll-contain p-1"
            >
              {shown.map((country, index) => (
                <li
                  key={country.code}
                  id={optionId(index)}
                  // Keeps the active country in view as it moves, and
                  // the current one when the list opens.
                  ref={
                    index === active
                      ? (node) => {
                          node?.scrollIntoView({ block: "nearest" });
                        }
                      : undefined
                  }
                  role="option"
                  aria-selected={country.code === code}
                  data-active={index === active || undefined}
                  onMouseMove={() => {
                    setActive(index);
                  }}
                  onMouseDown={(event) => {
                    // Keeps focus in the search box until the pick closes it.
                    event.preventDefault();
                  }}
                  onClick={() => {
                    pick(country);
                  }}
                  className="data-active:bg-paper-deep flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2"
                >
                  <Flag code={country.code} />
                  <span className="min-w-0 flex-1 truncate">
                    {country.name}
                  </span>
                  <span className="text-ink-soft tabular-nums">
                    {prefix(country)}
                  </span>
                  <CheckIcon
                    aria-hidden
                    className={cn(
                      "text-blue size-4 shrink-0",
                      country.code !== code && "invisible",
                    )}
                  />
                </li>
              ))}
            </ul>
            {shown.length === 0 ? (
              <p className="text-ink-soft px-4 pb-4 text-sm">
                {t("phoneCountryNone")}
              </p>
            ) : null}
          </PopoverContent>
        </Popover>
        <Input
          {...control("phone")}
          ref={inputRef}
          type="tel"
          autoComplete="tel-national"
          placeholder={selected?.example}
          defaultValue={values.phone}
          maxLength={30}
        />
      </div>
    </Field>
  );
}
