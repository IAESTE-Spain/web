"use client";

import type { SyntheticEvent } from "react";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import { ArrowRightIcon, LoaderCircleIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type {
  LeadFormTranslator,
  LeadInterest,
} from "@iaeste/validators/lead-options";
import { Button } from "@iaeste/ui/components/button";
import {
  leadInterests,
  OTHER_CITY,
  studyYears,
} from "@iaeste/validators/lead-options";

import type { FieldErrors, LeadField, LeadFormState } from "@/lib/leads/form";
import type { validateLead } from "@/lib/leads/validate";
import { Link } from "@/i18n/navigation";
import { submitLead } from "@/lib/leads/actions";
import {
  cityPrefill,
  initialLeadFormState,
  leadFields,
  leadInputFromFormData,
} from "@/lib/leads/form";
import {
  describedBy,
  Field,
  FieldError,
  NativeSelect,
  TextInput,
} from "./fields";
import { LeadSuccess } from "./lead-success";
import { LEAD_PREFILL_EVENT } from "./prefill";

/**
 * The shared schema brings zod with it, so it loads when someone first
 * interacts with the form rather than with every page that shows one.
 */
interface Validator {
  validateLead: typeof validateLead;
}
let validator: Validator | undefined;
let validatorLoad: Promise<Validator> | undefined;
const loadValidator = () =>
  (validatorLoad ??= import("@/lib/leads/validate").then((module) => {
    validator = module;
    return module;
  }));

export interface LeadFormProps {
  /** Cities with a committee, as people read them. */
  cities: string[];
  /** Suggestions for the university field. */
  universities: string[];
  /** City to preselect, e.g. from the finder's "no committee" link. */
  initialCity?: string;
  /** Interest to preselect; going abroad unless the page is about something else. */
  initialInterest?: LeadInterest;
}

/**
 * The student lead form. Validates with the shared schema as the person
 * types, submits through a server action, and still works as a plain HTML
 * form when JavaScript has not loaded.
 */
export function LeadForm({
  cities,
  universities,
  initialCity,
  initialInterest = "go_abroad",
}: LeadFormProps) {
  const t = useTranslations("LeadForm");
  const tErrors = useTranslations("LeadForm.errors");
  const locale = useLocale();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  const [state, formAction, pending] = useActionState(
    submitLead,
    initialLeadFormState,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [seenState, setSeenState] = useState<LeadFormState>(state);
  if (seenState !== state) {
    setSeenState(state);
    setErrors(state.status === "error" ? state.fieldErrors : {});
  }

  const values = state.status === "error" ? state.values : {};
  const prefill = cityPrefill(initialCity, cities);
  const translate: LeadFormTranslator = (key) => tErrors(key);
  const fieldId = (field: LeadField) => `${id}-${field}`;

  const focusFirstError = (found: FieldErrors) => {
    const first = leadFields.find((field) => found[field]);
    if (first) document.getElementById(fieldId(first))?.focus();
  };

  // After a server round trip, put focus where the problem is.
  useEffect(() => {
    if (state.status !== "error") return;
    if (Object.keys(state.fieldErrors).length > 0) {
      focusFirstError(state.fieldErrors);
    } else {
      summaryRef.current?.focus();
    }
    // `focusFirstError` only reads ids derived from `id`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  // The finder's "no committee here" link fills in the city.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const form = formRef.current;
      const detail = (event as CustomEvent<{ city: string }>).detail;
      const match = cityPrefill(detail.city, cities);
      if (!form) return;
      if (match) {
        const city = form.elements.namedItem("city") as HTMLSelectElement;
        const other = form.elements.namedItem("cityOther") as HTMLInputElement;
        city.value = match.city;
        other.value = match.cityOther;
      }
      form.scrollIntoView({ block: "start" });
      (form.elements.namedItem("name") as HTMLInputElement).focus({
        preventScroll: true,
      });
    };
    window.addEventListener(LEAD_PREFILL_EVENT, onPrefill);
    return () => {
      window.removeEventListener(LEAD_PREFILL_EVENT, onPrefill);
    };
  }, [cities]);

  const check = (form: HTMLFormElement, { validateLead: run }: Validator) =>
    run(
      leadInputFromFormData(new FormData(form), { locale, utm: {} }),
      translate,
    );

  const showErrors = (found: FieldErrors) => {
    setErrors(found);
    focusFirstError(found);
  };

  // Set while the form resubmits itself after a deferred check.
  const resubmitting = useRef(false);
  const resubmit = (form: HTMLFormElement) => {
    resubmitting.current = true;
    // A new task: a submission requested while the first submit event is
    // still being dispatched is ignored by the browser.
    setTimeout(() => {
      form.requestSubmit();
    }, 0);
  };

  const onSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    if (resubmitting.current) {
      resubmitting.current = false;
      setErrors({});
      return;
    }
    if (validator) {
      const result = check(form, validator);
      if (result.ok) {
        setErrors({});
        return;
      }
      event.preventDefault();
      showErrors(result.fieldErrors);
      return;
    }
    // Submitted before the check has loaded: hold the submission until it
    // has. If it cannot load, send anyway; the server validates too.
    event.preventDefault();
    loadValidator().then(
      (loaded) => {
        const result = check(form, loaded);
        if (result.ok) resubmit(form);
        else showErrors(result.fieldErrors);
      },
      () => {
        resubmit(form);
      },
    );
  };

  // Once a field shows an error, re-check it as the person corrects it.
  const onChange = (event: SyntheticEvent<HTMLFormElement>) => {
    if (!validator || Object.keys(errors).length === 0) return;
    const result = check(event.currentTarget, validator);
    const next = result.ok ? {} : result.fieldErrors;
    setErrors((shown) => {
      const kept: FieldErrors = {};
      for (const field of leadFields) {
        if (shown[field] && next[field]) kept[field] = next[field];
      }
      return kept;
    });
  };

  if (state.status === "success") return <LeadSuccess email={state.email} />;

  const errorCount = Object.keys(errors).length;
  const formError = state.status === "error" ? state.formError : undefined;
  const control = (field: LeadField, hint = false) => ({
    id: fieldId(field),
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": describedBy(fieldId(field), {
      hint,
      error: errors[field],
    }),
  });

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      onChange={onChange}
      onFocus={() => void loadValidator()}
      noValidate
      className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2 [&:has(option[value=other]:checked)_[data-city-other]]:flex"
    >
      <input type="hidden" name="locale" value={locale} />

      <p
        ref={summaryRef}
        tabIndex={-1}
        aria-live="assertive"
        className="text-destructive font-semibold outline-none empty:hidden sm:col-span-2"
      >
        {formError ??
          (errorCount > 0 ? t("summary", { count: errorCount }) : "")}
      </p>

      <Field id={fieldId("name")} label={t("name")} error={errors.name}>
        <TextInput
          {...control("name")}
          autoComplete="name"
          defaultValue={values.name}
          maxLength={120}
        />
      </Field>

      <Field
        id={fieldId("email")}
        label={t("email")}
        hint={t("emailHint")}
        error={errors.email}
      >
        <TextInput
          {...control("email", true)}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          defaultValue={values.email}
          maxLength={254}
        />
      </Field>

      <Field id={fieldId("city")} label={t("city")} error={errors.city}>
        <NativeSelect
          {...control("city")}
          required
          defaultValue={values.city ?? prefill?.city ?? ""}
        >
          <option value="" disabled>
            {t("cityPlaceholder")}
          </option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
          <option value={OTHER_CITY}>{t("cityOtherOption")}</option>
        </NativeSelect>
      </Field>

      {/* Shown by the form's `:has()` rule while "other" is selected, so it
          also works before JavaScript loads. */}
      <div data-city-other className="hidden flex-col">
        <Field
          id={fieldId("cityOther")}
          label={t("cityOther")}
          error={errors.cityOther}
        >
          <TextInput
            {...control("cityOther")}
            autoComplete="address-level2"
            defaultValue={values.cityOther ?? prefill?.cityOther}
            maxLength={120}
          />
        </Field>
      </div>

      <Field
        id={fieldId("university")}
        label={t("university")}
        hint={t("universityHint")}
        error={errors.university}
        className="sm:col-span-2"
      >
        <TextInput
          {...control("university", true)}
          list={`${id}-universities`}
          autoComplete="organization"
          defaultValue={values.university}
          maxLength={200}
        />
        <datalist id={`${id}-universities`}>
          {universities.map((university) => (
            <option key={university} value={university} />
          ))}
        </datalist>
      </Field>

      <Field id={fieldId("degree")} label={t("degree")} error={errors.degree}>
        <TextInput
          {...control("degree")}
          placeholder={t("degreePlaceholder")}
          defaultValue={values.degree}
          maxLength={200}
        />
      </Field>

      <Field
        id={fieldId("studyYear")}
        label={t("studyYear")}
        error={errors.studyYear}
      >
        <NativeSelect
          {...control("studyYear")}
          required
          defaultValue={values.studyYear ?? ""}
        >
          <option value="" disabled>
            {t("studyYearPlaceholder")}
          </option>
          {studyYears.map((year) => (
            <option key={year} value={year}>
              {t(`years.${year}`)}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <fieldset
        className="flex flex-col gap-3 sm:col-span-2"
        aria-describedby={
          errors.interest ? `${fieldId("interest")}-error` : undefined
        }
      >
        <legend className="text-ink mb-2 text-sm font-semibold">
          {t("interest")}
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {leadInterests.map((interest, index) => (
            <label
              key={interest}
              className="border-input bg-card hover:border-ink/50 has-checked:border-navy has-checked:bg-sky-tint has-focus-visible:ring-blue/25 flex cursor-pointer items-start gap-3 rounded-md border p-3.5 text-sm leading-snug transition-colors has-focus-visible:ring-3"
            >
              <input
                type="radio"
                name="interest"
                value={interest}
                id={index === 0 ? fieldId("interest") : undefined}
                defaultChecked={
                  (values.interest ?? initialInterest) === interest
                }
                className="accent-navy mt-0.5 size-4 shrink-0"
              />
              {t(`interests.${interest}`)}
            </label>
          ))}
        </div>
        <FieldError id={fieldId("interest")} error={errors.interest} />
      </fieldset>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            {...control("consent", true)}
            defaultChecked={values.consent === "on"}
            className="accent-navy mt-0.5 size-5 shrink-0 cursor-pointer"
          />
          <label
            htmlFor={fieldId("consent")}
            className="text-ink text-sm leading-relaxed"
          >
            {t.rich("consent", {
              link: (chunks) => (
                <Link
                  href="/privacy"
                  target="_blank"
                  className="text-blue-strong font-semibold underline underline-offset-3"
                >
                  {chunks}
                </Link>
              ),
            })}
          </label>
        </div>
        <p
          id={`${fieldId("consent")}-hint`}
          className="text-ink-soft pl-8 text-sm"
        >
          {t("consentHint")}
        </p>
        <div className="pl-8">
          <FieldError id={fieldId("consent")} error={errors.consent} />
        </div>
      </div>

      {/* Hidden from people; bots that fill every field give themselves away. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] size-px overflow-hidden"
      >
        <label htmlFor={`${id}-website`}>{t("honeypot")}</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="sm:col-span-2">
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="w-full sm:w-auto"
        >
          {pending ? (
            <>
              <LoaderCircleIcon className="animate-spin" />
              {t("submitting")}
            </>
          ) : (
            <>
              {t("submit")}
              <ArrowRightIcon />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
