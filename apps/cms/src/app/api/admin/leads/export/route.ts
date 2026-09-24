import type { NextRequest } from "next/server";

import type { SearchParams } from "../../../../../admin/filters";
import { getAdminApi } from "../../../../../admin/api/server";
import { exportLeads } from "../../../../../admin/leads/service";
import { currentUser } from "../../../../../admin/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/leads/export?status=confirmed&city=Zaragoza
 *
 * The leads table's CSV download, with the table's filters. Needs a signed-in
 * editor or administrator; the API token stays on the server.
 */
export async function GET(request: NextRequest): Promise<Response> {
  const params: SearchParams = {};
  for (const key of new Set(request.nextUrl.searchParams.keys())) {
    params[key] = request.nextUrl.searchParams.getAll(key);
  }
  return exportLeads(getAdminApi(), await currentUser(request.headers), params);
}
