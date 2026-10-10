import { Hono } from "hono";
import { z } from "zod";

import type {
  BroadcastRecipientRecord,
  BroadcastRecord,
} from "@iaeste/validators/broadcast";
import type { Page } from "@iaeste/validators/query";
import {
  broadcastAudienceSchema,
  broadcastDraftSchema,
  broadcastListQuerySchema,
  broadcastPreviewSchema,
  broadcastSendSchema,
  broadcastTestSchema,
  broadcastUpdateSchema,
} from "@iaeste/validators/broadcast";
import { paginationSchema } from "@iaeste/validators/query";

import type { BroadcastRepository } from "../../repositories/types";
import type { BroadcastService } from "../../services/broadcasts";
import { toBroadcastRecord, toRecipientRecord } from "../../lib/records";
import { validate } from "../../lib/validate";

const idParamSchema = z.object({ id: z.uuid() });

const notFound = { error: "not_found" as const };
const notDraft = { error: "not_draft" as const };

export interface AdminBroadcastRouteDependencies {
  broadcasts: BroadcastRepository;
  broadcastService: BroadcastService;
}

export function createAdminBroadcastRoutes({
  broadcasts,
  broadcastService,
}: AdminBroadcastRouteDependencies) {
  return new Hono()
    .get("/", validate("query", broadcastListQuerySchema), async (c) => {
      const { page, pageSize } = c.req.valid("query");
      const result = await broadcasts.list({ page, pageSize });
      const body: Page<BroadcastRecord> = {
        items: result.items.map(toBroadcastRecord),
        total: result.total,
        page,
        pageSize,
      };
      return c.json(body, 200);
    })
    .post("/", validate("json", broadcastDraftSchema), async (c) => {
      const created = await broadcastService.create(c.req.valid("json"));
      return c.json(toBroadcastRecord(created), 201);
    })
    .post("/audience", validate("json", broadcastAudienceSchema), async (c) => {
      const recipients = await broadcastService.audienceSize(
        c.req.valid("json").filters,
      );
      return c.json({ recipients }, 200);
    })
    .post("/preview", validate("json", broadcastPreviewSchema), async (c) => {
      const rendered = await broadcastService.preview(c.req.valid("json"));
      return c.json(rendered, 200);
    })
    .get("/:id", validate("param", idParamSchema), async (c) => {
      const broadcast = await broadcasts.get(c.req.valid("param").id);
      return broadcast
        ? c.json(toBroadcastRecord(broadcast), 200)
        : c.json(notFound, 404);
    })
    .patch(
      "/:id",
      validate("param", idParamSchema),
      validate("json", broadcastUpdateSchema),
      async (c) => {
        const result = await broadcastService.update(
          c.req.valid("param").id,
          c.req.valid("json"),
        );
        if (result.ok) return c.json(toBroadcastRecord(result.broadcast), 200);
        return result.error === "not_found"
          ? c.json(notFound, 404)
          : c.json(notDraft, 409);
      },
    )
    .delete("/:id", validate("param", idParamSchema), async (c) => {
      const result = await broadcastService.remove(c.req.valid("param").id);
      if (result.ok) return c.body(null, 204);
      return result.error === "not_found"
        ? c.json(notFound, 404)
        : c.json(notDraft, 409);
    })
    .get(
      "/:id/recipients",
      validate("param", idParamSchema),
      validate("query", paginationSchema),
      async (c) => {
        const { id } = c.req.valid("param");
        const { page, pageSize } = c.req.valid("query");
        if (!(await broadcasts.get(id))) return c.json(notFound, 404);
        const result = await broadcasts.recipients(id, { page, pageSize });
        const body: Page<BroadcastRecipientRecord> = {
          items: result.items.map(toRecipientRecord),
          total: result.total,
          page,
          pageSize,
        };
        return c.json(body, 200);
      },
    )
    .post(
      "/:id/test",
      validate("param", idParamSchema),
      validate("json", broadcastTestSchema),
      async (c) => {
        const { to, locale } = c.req.valid("json");
        const result = await broadcastService.sendTest(
          c.req.valid("param").id,
          to,
          locale,
        );
        if (result.ok) {
          return c.json(
            { status: "sent" as const, messageId: result.messageId },
            200,
          );
        }
        return result.error === "not_found"
          ? c.json(notFound, 404)
          : c.json(
              { error: "email_failed" as const, detail: result.detail },
              502,
            );
      },
    )
    .post(
      "/:id/send",
      validate("param", idParamSchema),
      validate("json", broadcastSendSchema),
      async (c) => {
        const result = await broadcastService.send(
          c.req.valid("param").id,
          c.req.valid("json").expectedRecipients,
        );
        if (result.ok) return c.json(toBroadcastRecord(result.broadcast), 200);

        switch (result.error) {
          case "not_found":
            return c.json(notFound, 404);
          case "unsupported_draft":
            return c.json(
              {
                error: result.error,
                filters: result.filters,
                placeholders: result.placeholders,
              },
              409,
            );
          case "recipient_count_changed":
            return c.json(
              {
                error: result.error,
                expected: result.expected,
                actual: result.actual,
              },
              409,
            );
          case "already_sent":
          case "send_in_progress":
            return c.json(
              {
                error: result.error,
                broadcast: toBroadcastRecord(result.broadcast),
              },
              409,
            );
          case "send_failed":
            return c.json(
              {
                error: result.error,
                detail: result.detail,
                broadcast: result.broadcast
                  ? toBroadcastRecord(result.broadcast)
                  : null,
              },
              502,
            );
        }
      },
    );
}
