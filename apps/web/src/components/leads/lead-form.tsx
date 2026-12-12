"use client";

import { ChevronDownIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import type { PhoneCountry } from "@iaeste/validators/phone-countries";
import { Input, Textarea } from "@iaeste/ui/components/input";

import type { UniversityGroup } from "@/lib/leads/form";
import { OTHER_UNIVERSITY, universityPrefill } from "@/lib/leads/form";
import { Field, FieldError, NativeSelect, OptionalLabel } from "./fields";
import { LeadFormFrame } from "./lead-form-frame";
import { PhoneField } from "./phone-field";

/**
 * The student lead form. Someone whose university has no committee picks
 * «another university» and reads that we help them find or start one.
 */
export function LeadForm({
  universityGroups,
  initialUniversity,
  phoneCountries,
}: {
  /** Universities with a committee, grouped by the committee's city. */
  universityGroups: UniversityGroup[];
  /** University to preselect, e.g. on a committee's own page. */
  initialUniversity?: string;
  /** What the phone's country picker offers, in the page's language. */
  phoneCountries: PhoneCountry[];
}) {
  const t = useTranslations("LeadForm");
  const prefill = universityPrefill(
    initialUniversity,
    universityGroups.flatMap((group) => group.universities),
  );

  return (
    <LeadFormFrame form="student" submitLabel={t("submit")}>
      {({ values, errors, fieldId, control }) => (
        <>
          <input type="hidden" name="interest" value="join_committee" />

          <Field
            id={fieldId("university")}
            label={t("university")}
            error={errors.university}
            className="sm:col-span-2"
          >
            <NativeSelect
              {...control("university")}
              required
              defaultValue={values.university ?? prefill?.university ?? ""}
            >
              <option value="" disabled>
                {t("universityPlaceholder")}
              </option>
              {universityGroups.map(({ city, universities }) => (
                <optgroup key={city} label={city}>
                  {universities.map((university) => (
                    <option key={university} value={university}>
                      {university}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={OTHER_UNIVERSITY}>
                {t("universityOtherOption")}
              </option>
            </NativeSelect>
          </Field>

          {/* Shown by the form's `:has()` rule while "other" is selected, so it
              also works before JavaScript loads. */}
          <div data-university-other className="hidden flex-col sm:col-span-2">
            <Field
              id={fieldId("universityOther")}
              label={t("universityOther")}
              hint={t("noCommittee")}
            >
              <Input
                {...control("universityOther", true)}
                autoComplete="organization"
                defaultValue={
                  values.universityOther ?? prefill?.universityOther
                }
                maxLength={200}
              />
            </Field>
          </div>

          <Field
            id={fieldId("degree")}
            label={<OptionalLabel>{t("degree")}</OptionalLabel>}
            error={errors.degree}
          >
            <Input
              {...control("degree")}
              placeholder={t("degreePlaceholder")}
              defaultValue={values.degree}
              maxLength={200}
            />
          </Field>

          <PhoneField
            label={<OptionalLabel>{t("phone")}</OptionalLabel>}
            countries={phoneCountries}
            fields={{ values, errors, fieldId, control }}
          />

          <details
            open={values.message || errors.message ? true : undefined}
            className="group sm:col-span-2"
          >
            <summary
              id={`${fieldId("message")}-label`}
              className="text-ink flex w-fit cursor-pointer list-none items-center gap-1.5 text-sm font-semibold [&::-webkit-details-marker]:hidden"
            >
              <span>
                <OptionalLabel>{t("addMessage")}</OptionalLabel>
              </span>
              <ChevronDownIcon
                aria-hidden
                className="text-ink-soft size-4 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="mt-2 flex flex-col gap-2">
              <Textarea
                {...control("message")}
                aria-labelledby={`${fieldId("message")}-label`}
                rows={4}
                defaultValue={values.message}
                maxLength={4000}
              />
              <FieldError id={fieldId("message")} error={errors.message} />
            </div>
          </details>
        </>
      )}
    </LeadFormFrame>
  );
}
