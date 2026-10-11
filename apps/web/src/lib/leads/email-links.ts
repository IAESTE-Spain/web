/**
 * The `?result=` an email link's page shows after its button was pressed,
 * from the status the API answered. `status` is undefined when the API could
 * not be reached.
 */
export function emailLinkResult<Done extends string>(
  done: Done,
  status: number | undefined,
): Done | "expired" | "invalid" | "error" {
  if (status === 200) return done;
  if (status === 410) return "expired";
  if (status === 400 || status === 404) return "invalid";
  return "error";
}
