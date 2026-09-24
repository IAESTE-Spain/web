import type { AdminViewConfig, CustomComponent } from "payload";

/**
 * Custom admin views that sit next to the collections: the lead list and
 * the broadcast composer, both backed by `apps/api` through its `/v1/admin`
 * endpoints (the CMS server holds `API_ADMIN_TOKEN`; the browser never does).
 *
 * Views render inside `components/AdminPage`, which sends visitors without a
 * session to the login page and checks the role before anything calls the
 * API. Server actions and the CSV route check the session themselves.
 *
 * Component paths are relative to `src/`. After changing them, run
 * `pnpm generate:importmap`.
 */
export const customViews: Record<string, AdminViewConfig> = {
  leads: {
    path: "/leads",
    exact: true,
    Component: "/admin/leads/LeadsView#LeadsView",
    meta: { title: "Contactos" },
  },
  lead: {
    path: "/leads/:id",
    exact: true,
    Component: "/admin/leads/LeadDetailView#LeadDetailView",
    meta: { title: "Contacto" },
  },
  broadcasts: {
    path: "/broadcasts",
    exact: true,
    Component: "/admin/broadcasts/BroadcastsView#BroadcastsView",
    meta: { title: "Envíos" },
  },
  broadcast: {
    path: "/broadcasts/:id",
    exact: true,
    Component: "/admin/broadcasts/BroadcastView#BroadcastView",
    meta: { title: "Envío" },
  },
};

/** Components rendered after the collection links in the side navigation. */
export const navLinks: CustomComponent[] = [
  "/admin/components/AdminNavLinks#AdminNavLinks",
];
