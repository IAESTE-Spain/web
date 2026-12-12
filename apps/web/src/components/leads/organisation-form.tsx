"use client";

import { useTranslations } from "next-intl";

import { Input, Textarea } from "@iaeste/ui/components/input";

import { Field, OptionalLabel } from "./fields";
import { LeadFormFrame } from "./lead-form-frame";

export type OrganisationInterest = "company" | "university" | "contact";

/**
 * The contact form for companies, universities and anyone else. `interest`
 * is what the message is about: a company or university must name itself,
 * a general contact may leave the organisation out.
 */
export function OrganisationForm({
  interest,
  committee,
}: {
  interest: OrganisationInterest;
  /** Slug of the committee whose site the form is on; its leads go there. */
  committee?: string;
}) {
  const t = useTranslations("OrganisationForm");

  const organisation = t(`organisation.${interest}`);

  return (
    <LeadFormFrame form="organisation" submitLabel={t("submit")}>
      {({ values, errors, fieldId, control }) => (
        <>
          <input type="hidden" name="interest" value={interest} />
          {committee ? (
            <input type="hidden" name="committee" value={committee} />
          ) : null}

          <Field
            id={fieldId("organisation")}
            label={
              interest === "contact" ? (
                <OptionalLabel>{organisation}</OptionalLabel>
              ) : (
                organisation
              )
            }
            error={errors.organisation}
            className="sm:col-span-2"
          >
            <Input
              {...control("organisation")}
              required={interest !== "contact"}
              autoComplete="organization"
              defaultValue={values.organisation}
              maxLength={200}
            />
          </Field>

          <Field
            id={fieldId("message")}
            label={t("message")}
            error={errors.message}
            className="sm:col-span-2"
          >
            <Textarea
              {...control("message")}
              required
              rows={5}
              defaultValue={values.message}
              maxLength={4000}
            />
          </Field>
        </>
      )}
    </LeadFormFrame>
  );
}
