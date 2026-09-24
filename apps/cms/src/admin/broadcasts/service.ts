import type {
  BroadcastRecipientRecord,
  BroadcastRecord,
} from "@iaeste/validators/broadcast";
import type { Locale } from "@iaeste/validators/locale";
import type { Page } from "@iaeste/validators/query";

import type { ApiClient } from "../api/client";
import type { ActionError, Result } from "../api/result";
import type { AdminUser } from "../auth";
import type { FilterValues } from "../filters";
import type { SendError } from "./send-errors";
import type { BroadcastContent } from "./validation";
import { fail, failureFrom, ok, reach, readJson } from "../api/result";
import { authorize } from "../auth";
import { toBroadcastFilters } from "../filters";
import { describeSendFailure } from "./send-errors";
import { validateContent } from "./validation";

export const BROADCASTS_PAGE_SIZE = 25;
export const RECIPIENTS_PAGE_SIZE = 50;

export async function listBroadcasts(
  api: ApiClient,
  page: number,
): Promise<Result<Page<BroadcastRecord>>> {
  const sent = await reach(() =>
    api.v1.admin.broadcasts.$get({
      query: { page: String(page), pageSize: String(BROADCASTS_PAGE_SIZE) },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return failureFrom(response);
}

export async function getBroadcast(
  api: ApiClient,
  id: string,
): Promise<Result<BroadcastRecord>> {
  const sent = await reach(() =>
    api.v1.admin.broadcasts[":id"].$get({ param: { id } }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return failureFrom(response);
}

export async function listRecipients(
  api: ApiClient,
  id: string,
  page: number,
): Promise<Result<Page<BroadcastRecipientRecord>>> {
  const sent = await reach(() =>
    api.v1.admin.broadcasts[":id"].recipients.$get({
      param: { id },
      query: { page: String(page), pageSize: String(RECIPIENTS_PAGE_SIZE) },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return failureFrom(response);
}

export interface DraftInput extends BroadcastContent {
  /** Missing for a new draft. */
  id?: string;
  filters: FilterValues;
}

export type SaveError = ActionError & {
  fields?: Partial<Record<keyof BroadcastContent, string>>;
};

/** Creates the draft, or updates it when `id` is set. */
export async function saveDraft(
  api: ApiClient,
  user: AdminUser | null,
  input: DraftInput,
): Promise<Result<BroadcastRecord, SaveError>> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) return allowed;

  const fields = validateContent(input);
  if (fields.subject || fields.body) {
    return fail<SaveError>({
      code: "invalid_request",
      message: "Revisa los campos marcados.",
      fields,
    });
  }

  const json = {
    subject: input.subject.trim(),
    body: input.body.trim(),
    filters: toBroadcastFilters(input.filters),
  };
  const { id } = input;

  if (id === undefined) {
    const sent = await reach(() => api.v1.admin.broadcasts.$post({ json }));
    if (!sent.ok) return sent;
    const response = sent.data;
    if (response.status === 201) return ok(await response.json());
    return failureFrom(response);
  }

  const sent = await reach(() =>
    api.v1.admin.broadcasts[":id"].$patch({ param: { id }, json }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return failureFrom(response);
}

export async function deleteDraft(
  api: ApiClient,
  user: AdminUser | null,
  id: string,
): Promise<Result<null>> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) return allowed;
  const sent = await reach(() =>
    api.v1.admin.broadcasts[":id"].$delete({ param: { id } }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 204) return ok(null);
  return failureFrom(response);
}

/** How many confirmed leads the filters reach right now. */
export async function countAudience(
  api: ApiClient,
  user: AdminUser | null,
  filters: FilterValues,
): Promise<Result<number>> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) return allowed;
  const sent = await reach(() =>
    api.v1.admin.broadcasts.audience.$post({
      json: { filters: toBroadcastFilters(filters) },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok((await response.json()).recipients);
  return failureFrom(response);
}

export interface Preview {
  subject: string;
  html: string;
}

/** Renders unsaved content with sample values, as the send will. */
export async function previewContent(
  api: ApiClient,
  user: AdminUser | null,
  content: BroadcastContent & { locale: Locale },
): Promise<Result<Preview, SaveError>> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) return allowed;
  const fields = validateContent(content);
  if (fields.subject || fields.body) {
    return fail<SaveError>({
      code: "invalid_request",
      message: "Revisa los campos marcados.",
      fields,
    });
  }
  const sent = await reach(() =>
    api.v1.admin.broadcasts.preview.$post({
      json: {
        subject: content.subject.trim(),
        body: content.body.trim(),
        locale: content.locale,
      },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) {
    const { subject, html } = await response.json();
    return ok({ subject, html });
  }
  return failureFrom(response);
}

/**
 * Sends one copy of a saved draft to the signed-in user. The address comes
 * from the session, never from the form, so the button cannot be used to
 * mail anyone else.
 */
export async function sendTest(
  api: ApiClient,
  user: AdminUser | null,
  id: string,
  locale: Locale,
): Promise<Result<{ to: string }>> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) return allowed;
  const to = allowed.data.email;
  const sent = await reach(() =>
    api.v1.admin.broadcasts[":id"].test.$post({
      param: { id },
      json: { to, locale },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok({ to });
  return failureFrom(response);
}

/**
 * Sends the broadcast to `expectedRecipients` people, the number the editor
 * just confirmed. The API refuses if the audience changed in between.
 */
export async function sendBroadcast(
  api: ApiClient,
  user: AdminUser | null,
  id: string,
  expectedRecipients: number,
): Promise<Result<BroadcastRecord, SendError>> {
  const allowed = authorize(user, "staff");
  if (!allowed.ok) return allowed;
  const sent = await reach(() =>
    api.v1.admin.broadcasts[":id"].send.$post({
      param: { id },
      json: { expectedRecipients },
    }),
  );
  if (!sent.ok) return sent;
  const response = sent.data;
  if (response.status === 200) return ok(await response.json());
  return fail(describeSendFailure(response.status, await readJson(response)));
}
