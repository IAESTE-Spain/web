import type {
  LeadRecord,
  MonthlyLeads,
  UncoveredUniversity,
} from "@iaeste/validators/lead-admin";
import type { Page } from "@iaeste/validators/query";

import type { ApiClient } from "../api/client";
import type { Result } from "../api/result";
import type { AdminUser } from "../auth";
import type { FilterValues, SearchParams } from "../filters";
import type { CommitteeSlugOf } from "./committees";
import { fail, failureFrom, messages, ok, reach } from "../api/result";
import { authorize } from "../auth";
import { parseFilters, toQuery } from "../filters";
import { leadsCommittee } from "./committees";

/** Rows per page in the leads table. */
export const LEADS_PAGE_SIZE = 50;

/**
 * The filters with a committee editor's committee forced in, whatever the
 * URL asked for. `committee` is null for national staff.
 */
export function scopeFilters(
  filters: FilterValues,
  committee: string | null,
): FilterValues {
  return committee === null ? filters : { ...filters, committee: [committee] };
}

export async function listLeads(
  api: ApiClient,
  filters: FilterValues,
  page: number,
  committee: string | null,
  pageSize = LEADS_PAGE_SIZE,
): Promise<Result<Page<LeadRecord>>> {
  const sent = await reach(() =>
    api.v1.admin.leads.$get({
      query: {
        ...toQuery(scopeFilters(filters, committee)),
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

/** One lead. Another committee's lead is not found for a committee editor. */
export async function getLead(
  api: ApiClient,
  id: string,
  committee: string | null,
): Promise<Result<LeadRecord>> {
  const sent = await reach(() =>
    api.v1.admin.leads[":id"].$get({ param: { id } }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status !== 200) return failureFrom(response);
  const lead = await response.json();
  if (committee !== null && lead.committee !== committee) {
    return fail({ code: "not_found", message: messages.not_found });
  }
  return ok(lead);
}

/** Universities with leads that have no committee, for expansion planning. */
export async function listUncoveredUniversities(
  api: ApiClient,
): Promise<Result<UncoveredUniversity[]>> {
  const sent = await reach(() =>
    api.v1.admin.leads["uncovered-universities"].$get({ query: {} }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok((await response.json()).items);
  return failureFrom(response);
}

/** How many leads wrote each month, by who they are. */
export async function listMonthlyLeads(
  api: ApiClient,
): Promise<Result<MonthlyLeads[]>> {
  const sent = await reach(() => api.v1.admin.leads.monthly.$get());
  if (!sent.ok) return sent;
  const response = sent.data;
  // The type covers only what the route itself answers, not a refused token.
  if ((response.status as number) === 200)
    return ok((await response.json()).items);
  return failureFrom(response);
}

/**
 * Marks whether a lead became a committee member. A committee editor can
 * only mark their own committee's leads.
 */
export async function setJoined(
  api: ApiClient,
  user: AdminUser | null,
  id: string,
  joined: boolean,
  slugOf: CommitteeSlugOf,
): Promise<Result<null>> {
  const allowed = authorize(user, "leads");
  if (!allowed.ok) return allowed;
  const committee = await leadsCommittee(allowed.data, slugOf);
  const lead = await getLead(api, id, committee);
  if (!lead.ok) return lead;
  const sent = await reach(() =>
    api.v1.admin.leads[":id"].$patch({ param: { id }, json: { joined } }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(null);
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
 * so the browser downloads it without ever seeing the service token. A
 * committee editor gets their committee's leads only.
 */
export async function exportLeads(
  api: ApiClient,
  user: AdminUser | null,
  params: SearchParams,
  slugOf: CommitteeSlugOf,
): Promise<Response> {
  const allowed = authorize(user, "leads");
  if (!allowed.ok) {
    return textResponse(
      allowed.error.code === "unauthenticated" ? 401 : 403,
      allowed.error.message,
    );
  }

  const committee = await leadsCommittee(allowed.data, slugOf);
  const sent = await reach(() =>
    api.v1.admin.leads["export.csv"].$get({
      query: toQuery(scopeFilters(parseFilters(params), committee)),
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
