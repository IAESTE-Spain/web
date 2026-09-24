/**
 * The finder asks the lead form on the same page to fill in a city. The link
 * that sends this event also works without JavaScript: it carries the city in
 * the query string and the page prefills the form on the server.
 */
export const LEAD_PREFILL_EVENT = "iaeste:lead-prefill";

export function requestLeadPrefill(city: string) {
  window.dispatchEvent(
    new CustomEvent(LEAD_PREFILL_EVENT, { detail: { city } }),
  );
}
