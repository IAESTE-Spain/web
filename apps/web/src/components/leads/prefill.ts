/**
 * The finder asks the lead form on the same page to select "another
 * university", for someone whose city has no committee. Without JavaScript
 * the link just jumps to the form.
 */
export const LEAD_PREFILL_EVENT = "iaeste:lead-prefill";

export function requestLeadPrefill() {
  window.dispatchEvent(new CustomEvent(LEAD_PREFILL_EVENT));
}
