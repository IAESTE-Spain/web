"use client";

import type { ReactNode, SyntheticEvent } from "react";
import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ArrowRightIcon, LoaderCircleIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import type { LeadFormTranslator } from "@iaeste/validators/lead-options";
import { Button } from "@iaeste/ui/components/button";
import { Input } from "@iaeste/ui/components/input";

import type { EventData } from "@/lib/analytics";
import type {
  FieldErrors,
  LeadField,
  LeadFormState,
  LeadFormValues,
} from "@/lib/leads/form";
import type { validateLead } from "@/lib/leads/validate";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { submitLead } from "@/lib/leads/actions";
import {
  initialLeadFormState,
  leadAudience,
  leadFields,
  leadInputFromFormData,
  OTHER_UNIVERSITY,
} from "@/lib/leads/form";
import { utmFromSearchParams } from "@/lib/leads/utm";
import { describedBy, Field, FieldError } from "./fields";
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

/** What a form's own fields need to show their value and their error. */
export interface LeadFields {
  /** What was submitted, to show again after a round trip. */
  values: LeadFormValues;
  errors: FieldErrors;
  fieldId: (field: LeadField) => string;
  /** The props every control takes; `hint` when its field shows one. */
  control: (
    field: LeadField,
    hint?: boolean,
  ) => {
    id: string;
    name: LeadField;
    "aria-invalid": true | undefined;
    "aria-describedby": string | undefined;
  };
}

const subscribeNever = () => () => undefined;
const currentSearch = () => window.location.search;
const noSearch = () => "";

/**
 * What every lead form shares: the name, email and newsletter fields, the
 * checks, the submission and its analytics. `children` adds the fields of
 * one form, an `interest` included. Validates with the shared schema as the
 * person types, submits through a server action, and still works as a plain
 * HTML form when JavaScript has not loaded.
 */
export function LeadFormFrame({
  form: formName,
  submitLabel,
  children,
}: {
  /** Which form this is, for analytics. */
  form: "student" | "organisation";
  submitLabel: string;
  children: (fields: LeadFields) => ReactNode;
}) {
  const t = useTranslations("LeadForm");
  const tErrors = useTranslations("LeadForm.errors");
  const locale = useLocale();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  // Read from the page address after hydration; nothing is stored.
  const search = useSyncExternalStore(subscribeNever, currentSearch, noSearch);
  const utm = utmFromSearchParams(new URLSearchParams(search)) ?? {};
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
  const translate: LeadFormTranslator = (key) => tErrors(key);
  const fieldId = (field: LeadField) => `${id}-${field}`;

  const focusFirstError = (found: FieldErrors) => {
    const first = leadFields.find((field) => found[field]);
    if (first) document.getElementById(fieldId(first))?.focus();
  };

  // What the person chose, for the analytics events of this submission.
  const submitted = useRef<EventData>({});
  const trackSubmit = (form: HTMLFormElement) => {
    // A control, or the list of a group of radio buttons.
    const value = (name: LeadField) =>
      (form.elements.namedItem(name) as HTMLInputElement | null)?.value ?? "";
    const university = value("university");
    submitted.current = {
      audience: leadAudience(value("interest"), university),
      ...(university ? { university } : {}),
      newsletter: (form.elements.namedItem("newsletter") as HTMLInputElement)
        .checked,
    };
    track("lead-submit", submitted.current);
  };
  const started = useRef(false);

  // After a server round trip, report the outcome and put focus where the
  // problem is.
  useEffect(() => {
    if (state.status === "success") track("lead-sent", submitted.current);
    if (state.status !== "error") return;
    track("lead-error", {
      fields: Object.keys(state.fieldErrors).join(",") || "form",
    });
    if (Object.keys(state.fieldErrors).length > 0) {
      focusFirstError(state.fieldErrors);
    } else {
      summaryRef.current?.focus();
    }
    // `focusFirstError` only reads ids derived from `id`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  // The finder's "no committee here" link picks "another university".
  useEffect(() => {
    const onPrefill = () => {
      const form = formRef.current;
      if (!form) return;
      const university = form.elements.namedItem(
        "university",
      ) as HTMLSelectElement | null;
      if (!university) return;
      university.value = OTHER_UNIVERSITY;
      form.scrollIntoView({ block: "start" });
      (form.elements.namedItem("name") as HTMLInputElement).focus({
        preventScroll: true,
      });
    };
    window.addEventListener(LEAD_PREFILL_EVENT, onPrefill);
    return () => {
      window.removeEventListener(LEAD_PREFILL_EVENT, onPrefill);
    };
  }, []);

  const check = (form: HTMLFormElement, { validateLead: run }: Validator) =>
    run(leadInputFromFormData(new FormData(form), { locale }), translate);

  const showErrors = (found: FieldErrors) => {
    track("lead-form-invalid", { fields: Object.keys(found).join(",") });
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
      trackSubmit(form);
      return;
    }
    if (validator) {
      const result = check(form, validator);
      if (result.ok) {
        setErrors({});
        trackSubmit(form);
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

  if (state.status === "success") {
    return <LeadSuccess email={state.email} newsletter={state.newsletter} />;
  }

  const errorCount = Object.keys(errors).length;
  const formError = state.status === "error" ? state.formError : undefined;
  const control: LeadFields["control"] = (field, hint = false) => ({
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
      onFocus={() => {
        void loadValidator();
        if (started.current) return;
        started.current = true;
        track("lead-form-start", { form: formName });
      }}
      noValidate
      className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2 [&:has(option[value=other]:checked)_[data-university-other]]:flex"
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="utm_source" value={utm.utmSource ?? ""} />
      <input type="hidden" name="utm_medium" value={utm.utmMedium ?? ""} />
      <input type="hidden" name="utm_campaign" value={utm.utmCampaign ?? ""} />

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
        <Input
          {...control("name")}
          autoComplete="name"
          defaultValue={values.name}
          maxLength={120}
        />
      </Field>

      <Field id={fieldId("email")} label={t("email")} error={errors.email}>
        <Input
          {...control("email")}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          defaultValue={values.email}
          maxLength={254}
        />
      </Field>

      {children({ values, errors, fieldId, control })}

      <div className="flex items-start gap-3 sm:col-span-2">
        <input
          type="checkbox"
          {...control("newsletter")}
          defaultChecked={values.newsletter === "on"}
          className="accent-navy mt-0.5 size-5 shrink-0 cursor-pointer"
        />
        <label
          htmlFor={fieldId("newsletter")}
          className="text-ink text-sm leading-relaxed"
        >
          {t("newsletter")}
        </label>
      </div>

      <div className="-mt-3 flex items-start gap-3 sm:col-span-2">
        <input
          type="checkbox"
          {...control("privacy")}
          defaultChecked={values.privacy === "on"}
          className="accent-navy mt-0.5 size-5 shrink-0 cursor-pointer"
        />
        <div className="flex flex-col gap-2">
          <label
            htmlFor={fieldId("privacy")}
            className="text-ink text-sm leading-relaxed"
          >
            {t.rich("privacy", {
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
          <FieldError id={fieldId("privacy")} error={errors.privacy} />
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

      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        <p className="text-ink-soft text-sm leading-relaxed">{t("dataUse")}</p>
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
              {submitLabel}
              <ArrowRightIcon />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
