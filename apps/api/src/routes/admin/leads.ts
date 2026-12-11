import { Hono } from "hono";
import { z } from "zod";

import type {
  LeadRecord,
  MonthlyLeads,
  UncoveredUniversity,
} from "@iaeste/validators/lead-admin";
import type { Page } from "@iaeste/validators/query";
import {
  leadFiltersSchema,
  leadListQuerySchema,
  leadUpdateSchema,
  uncoveredUniversitiesQuerySchema,
} from "@iaeste/validators/lead-admin";

import type { LeadRepository } from "../../repositories/types";
import { toCsv } from "../../lib/csv";
import { toLeadRecord } from "../../lib/records";
import { validate } from "../../lib/validate";

/** Rows in one CSV export. Far above the expected list size. */
export const CSV_EXPORT_LIMIT = 50_000;

const csvColumns = [
  "id",
  "email",
  "name",
  "university",
  "organisation",
  "committee",
  "degree",
  "studyYear",
  "phone",
  "message",
  "interest",
  "locale",
  "status",
  "utmSource",
  "utmMedium",
  "utmCampaign",
  "consentAt",
  "consentIp",
  "confirmedAt",
  "unsubscribedAt",
  "joinedAt",
  "createdAt",
] as const satisfies readonly (keyof LeadRecord)[];

const idParamSchema = z.object({ id: z.uuid() });

export function createAdminLeadRoutes({ leads }: { leads: LeadRepository }) {
  return new Hono()
    .get("/", validate("query", leadListQuerySchema), async (c) => {
      const { page, pageSize, ...filters } = c.req.valid("query");
      const result = await leads.list(filters, { page, pageSize });
      const body: Page<LeadRecord> = {
        items: result.items.map(toLeadRecord),
        total: result.total,
        page,
        pageSize,
      };
      return c.json(body, 200);
    })
    .get("/export.csv", validate("query", leadFiltersSchema), async (c) => {
      const rows = await leads.listAll(c.req.valid("query"), CSV_EXPORT_LIMIT);
      const records = rows.map(toLeadRecord);
      const csv = toCsv(
        csvColumns,
        records.map((record) => csvColumns.map((column) => record[column])),
      );
      const date = new Date().toISOString().slice(0, 10);
      return c.body(csv, 200, {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="leads-${date}.csv"`,
        "Cache-Control": "no-store",
      });
    })
    .get(
      "/uncovered-universities",
      validate("query", uncoveredUniversitiesQuerySchema),
      async (c) => {
        const { status } = c.req.valid("query");
        const rows = await leads.universityRollup(status ?? []);
        const items: UncoveredUniversity[] = rows.map((row) => ({
          university: row.university,
          leads: row.leads,
          confirmed: row.confirmed,
          latestAt: row.latestAt.toISOString(),
        }));
        return c.json({ items }, 200);
      },
    )
    .get("/monthly", async (c) => {
      const items: MonthlyLeads[] = await leads.monthly();
      return c.json({ items }, 200);
    })
    .get("/:id", validate("param", idParamSchema), async (c) => {
      const lead = await leads.findById(c.req.valid("param").id);
      return lead
        ? c.json(toLeadRecord(lead), 200)
        : c.json({ error: "not_found" as const }, 404);
    })
    .patch(
      "/:id",
      validate("param", idParamSchema),
      validate("json", leadUpdateSchema),
      async (c) => {
        const { joined } = c.req.valid("json");
        const lead = await leads.update(c.req.valid("param").id, {
          joinedAt: joined ? new Date() : null,
        });
        return lead
          ? c.json(toLeadRecord(lead), 200)
          : c.json({ error: "not_found" as const }, 404);
      },
    )
    .delete("/:id", validate("param", idParamSchema), async (c) => {
      const deleted = await leads.delete(c.req.valid("param").id);
      return deleted
        ? c.body(null, 204)
        : c.json({ error: "not_found" as const }, 404);
    });
}
