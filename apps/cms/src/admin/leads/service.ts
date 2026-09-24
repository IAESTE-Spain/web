import type { LeadRecord, UncoveredCity } from "@iaeste/validators/lead-admin";
import type { Page } from "@iaeste/validators/query";

import type { ApiClient } from "../api/client";
import type { Result } from "../api/result";
import type { AdminUser } from "../auth";
import type { FilterValues, SearchParams } from "../filters";
import { failureFrom, ok, reach } from "../api/result";
import { authorize } from "../auth";
import { parseFilters, toQuery } from "../filters";

/** Rows per page in the leads table. */
export const LEADS_PAGE_SIZE = 50;

export async function listLeads(
  api: ApiClient,
  filters: FilterValues,
  page: number,
  pageSize = LEADS_PAGE_SIZE,
): Promise<Result<Page<LeadRecord>>> {
  const sent = await reach(() =>
    api.v1.admin.leads.$get({
      query: {
        ...toQuery(filters),
        page: String(page),
        pageSize: String(pageSize),
      },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return failureFrom(response);
}

export async function getLead(
  api: ApiClient,
  id: string,
): Promise<Result<LeadRecord>> {
  const sent = await reach(() =>
    api.v1.admin.leads[":id"].$get({ param: { id } }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return failureFrom(response);
}

/**
 * Cities with leads and no committee. The API does not know which cities
 * have one, so the caller passes the active committees' cities and slugs.
 */
export async function listUncoveredCities(
  api: ApiClient,
  committees: readonly string[],
): Promise<Result<UncoveredCity[]>> {
  const sent = await reach(() =>
    api.v1.admin.leads["uncovered-cities"].$get({
      query: { committee: [...new Set(committees)] },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok((await response.json()).items);
  return failureFrom(response);
}

/**
 * Erases a lead and its send log, for a data-erasure request. Administrators
 * only; editors see the button disabled, and this check is what enforces it.
 */
export async function deleteLead(
  api: ApiClient,
  user: AdminUser | null,
  id: string,
): Promise<Result<null>> {
  const allowed = authorize(user, "administrator");
  if (!allowed.ok) return allowed;
  const sent = await reach(() =>
    api.v1.admin.leads[":id"].$delete({ param: { id } }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 204) return ok(null);
  return failureFrom(response);
}

const textResponse = (status: number, message: string) =>
  new Response(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });

/**
 * The CSV export, for `GET /api/admin/leads/export`. It takes the same
 * filters as the table's URL and streams the API's file through unchanged,
 * so the browser downloads it without ever seeing the service token.
 */
export async function exportLeads(
  api: ApiClient,
  user: AdminUser | null,
  params: SearchParams,
): Promise<Response> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) {
    return textResponse(
      allowed.error.code === "unauthenticated" ? 401 : 403,
      allowed.error.message,
    );
  }

  const sent = await reach(() =>
    api.v1.admin.leads["export.csv"].$get({
      query: toQuery(parseFilters(params)),
    }),
  );
  if (!sent.ok) return textResponse(502, sent.error.message);

  const response = sent.data;
  if (response.status !== 200) {
    const failure = await failureFrom(response);
    return textResponse(502, failure.error.message);
  }

  const date = new Date().toISOString().slice(0, 10);
  return new Response(response.body, {
    status: 200,
    headers: {
      "Content-Type":
        response.headers.get("Content-Type") ?? "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="contactos-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
