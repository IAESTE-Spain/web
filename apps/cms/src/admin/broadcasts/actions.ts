"use server";

import type { BroadcastRecord } from "@iaeste/validators/broadcast";
import type { Locale } from "@iaeste/validators/locale";

import type { Result } from "../api/result";
import type { FilterValues } from "../filters";
import type { SendError } from "./send-errors";
import type { DraftInput, Preview, SaveError } from "./service";
import type { BroadcastContent } from "./validation";
import { getAdminApi } from "../api/server";
import { currentUser } from "../session";
import {
  countAudience,
  deleteDraft,
  previewContent,
  saveDraft,
  sendBroadcast,
  sendTest,
} from "./service";

/*
 * Server actions for the broadcast editor. Each one reads the signed-in user
 * from the session cookie and the service functions check the role before
 * anything reaches the API.
 */

export async function saveDraftAction(
  input: DraftInput,
): Promise<Result<BroadcastRecord, SaveError>> {
  return saveDraft(getAdminApi(), await currentUser(), input);
}

export async function deleteDraftAction(id: string): Promise<Result<null>> {
  return deleteDraft(getAdminApi(), await currentUser(), id);
}

export async function countAudienceAction(
  filters: FilterValues,
): Promise<Result<number>> {
  return countAudience(getAdminApi(), await currentUser(), filters);
}

export async function previewAction(
  content: BroadcastContent & { locale: Locale },
): Promise<Result<Preview, SaveError>> {
  return previewContent(getAdminApi(), await currentUser(), content);
}

export async function sendTestAction(
  id: string,
  locale: Locale,
): Promise<Result<{ to: string }>> {
  return sendTest(getAdminApi(), await currentUser(), id, locale);
}

export async function sendBroadcastAction(
  id: string,
  expectedRecipients: number,
): Promise<Result<BroadcastRecord, SendError>> {
  return sendBroadcast(
    getAdminApi(),
    await currentUser(),
    id,
    expectedRecipients,
  );
}
