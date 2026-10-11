import type { DateFieldValidation, TextFieldSingleValidation } from "payload";
import { date, text } from "payload/shared";

/**
 * Text validators that keep Payload's own checks (required, length) and add
 * a URL rule on top. A custom `validate` replaces the default one, so the
 * default runs first here.
 */
function urlValidator(pattern: RegExp, message: string) {
  const validate: TextFieldSingleValidation = (value, options) => {
    const base = text(value, options);
    if (base !== true) return base;
    if (!value) return true;
    return pattern.test(value) ? true : message;
  };
  return validate;
}

export const httpsUrl = urlValidator(
  /^https:\/\/\S+$/,
  "Pega el enlace completo, empezando por https://",
);

export const webOrMailUrl = urlValidator(
  /^(https?:\/\/|mailto:)\S+$/,
  "Empieza por https:// o mailto:",
);

/**
 * For an `endsAt` next to a `startsAt`: optional, but never earlier. Keeps
 * Payload's own date check, which a custom `validate` replaces.
 */
export const endsAfterStart: DateFieldValidation = (value, options) => {
  const base = date(value, options);
  if (base !== true) return base;
  const { startsAt } = (options.siblingData ?? {}) as { startsAt?: unknown };
  if (!value || (typeof startsAt !== "string" && !(startsAt instanceof Date))) {
    return true;
  }
  return new Date(value) < new Date(startsAt)
    ? "Termina antes de empezar. Pon una fecha igual o posterior al inicio."
    : true;
};
