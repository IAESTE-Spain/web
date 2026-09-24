import { Hono } from "hono";

import type { LeadRepository } from "../../repositories/types";
import type { AdminBroadcastRouteDependencies } from "./broadcasts";
import { requireAdminToken } from "./auth";
import { createAdminBroadcastRoutes } from "./broadcasts";
import { createAdminLeadRoutes } from "./leads";

export interface AdminRouteDependencies extends AdminBroadcastRouteDependencies {
  adminToken: string;
  leads: LeadRepository;
}

/** Everything under `/v1/admin`. Called server to server by the CMS. */
export function createAdminRoutes(deps: AdminRouteDependencies) {
  return new Hono()
    .use(requireAdminToken(deps.adminToken))
    .route("/leads", createAdminLeadRoutes(deps))
    .route("/broadcasts", createAdminBroadcastRoutes(deps));
}
