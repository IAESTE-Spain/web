/**
 * URLs of the custom admin views. The admin lives at Payload's default
 * `/admin` route; `views.ts` registers the paths relative to it.
 */
export const ADMIN_ROUTE = "/admin";

export const paths = {
  leads: `${ADMIN_ROUTE}/leads`,
  lead: (id: string) => `${ADMIN_ROUTE}/leads/${encodeURIComponent(id)}`,
  leadsExport: "/api/admin/leads/export",
  broadcasts: `${ADMIN_ROUTE}/broadcasts`,
  newBroadcast: `${ADMIN_ROUTE}/broadcasts/new`,
  broadcast: (id: string) =>
    `${ADMIN_ROUTE}/broadcasts/${encodeURIComponent(id)}`,
  login: (redirectTo: string) =>
    `${ADMIN_ROUTE}/login?redirect=${encodeURIComponent(redirectTo)}`,
} as const;
