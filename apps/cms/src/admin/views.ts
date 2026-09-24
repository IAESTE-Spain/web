import type { AdminViewConfig, CustomComponent } from "payload";

/**
 * Custom admin views that sit next to the collections: the lead list and
 * the broadcast composer, both backed by `apps/api` through its `/v1/admin`
 * endpoints (the CMS server holds `API_ADMIN_TOKEN`; the browser never does).
 *
 * To add one, register it here and it is wired into the config:
 *
 *   customViews.leads = {
 *     path: "/leads",
 *     Component: "/admin/leads/LeadsView#LeadsView",
 *     meta: { title: "Contactos" },
 *   };
 *   navLinks.push("/admin/nav/AdminNavLinks#AdminNavLinks");
 *
 * The view component must check the user's role on the server before calling
 * the API. Paths are relative to `src/`, then run `pnpm generate:importmap`.
 */
export const customViews: Record<string, AdminViewConfig> = {};

/** Components rendered after the collection links in the side navigation. */
export const navLinks: CustomComponent[] = [];
