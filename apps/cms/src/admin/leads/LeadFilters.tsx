"use client";

import type { SyntheticEvent } from "react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@payloadcms/ui";

import type { FilterValues } from "../filters";
import type { CommitteeOption } from "./committees";
import { FilterFields } from "../components/FilterFields";
import { countActive, emptyFilters, toSearchString } from "../filters";
import { paths } from "../paths";

interface LeadFiltersProps {
  initial: FilterValues;
  /** For national staff; a committee editor only sees their own. */
  committees?: CommitteeOption[];
}

/** The filter form above the leads table. Applying it updates the URL. */
export function LeadFilters({ initial, committees }: LeadFiltersProps) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const active = countActive(initial);

  const apply = (next: FilterValues) => {
    startTransition(() => {
      router.push(`${paths.leads}${toSearchString(next)}`);
    });
  };

  const onSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    apply(values);
  };

  const onReset = () => {
    setValues(emptyFilters);
    apply(emptyFilters);
  };

  return (
    <form
      className="iaeste-filters iaeste-filters--collapsible"
      onSubmit={onSubmit}
      aria-busy={pending}
      data-open={open}
    >
      <Button
        type="button"
        buttonStyle="secondary"
        size="medium"
        margin={false}
        className="iaeste-filters__toggle"
        extraButtonProps={{
          "aria-expanded": open,
          "aria-controls": "lead-filters",
        }}
        onClick={() => {
          setOpen(!open);
        }}
      >
        {active > 0 ? `Filtros (${active})` : "Filtros"}
      </Button>
      <div className="iaeste-filters__body" id="lead-filters">
        <FilterFields
          values={values}
          onChange={setValues}
          committees={committees}
          idPrefix="leads"
        />
        <div className="iaeste-filters__actions">
          <Button
            type="submit"
            buttonStyle="primary"
            size="medium"
            disabled={pending}
          >
            {pending ? "Filtrando…" : "Aplicar filtros"}
          </Button>
          {active > 0 ? (
            <Button
              type="button"
              buttonStyle="secondary"
              size="medium"
              onClick={onReset}
              disabled={pending}
            >
              Quitar filtros
            </Button>
          ) : null}
        </div>
      </div>
    </form>
  );
}
