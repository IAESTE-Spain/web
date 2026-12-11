import type { Logger } from "../lib/logger";
import type { LeadRepository } from "../repositories/types";

/** Days an expired opt-in link is kept before its request is dropped. */
const UNCONFIRMED_DAYS = 30;
/** Years without activity after which a contact is erased. */
const INACTIVE_YEARS = 2;

/** Keeps the promises the privacy policy makes about how long data is kept. */
export async function applyRetention(
  leads: LeadRepository,
  now: Date,
  logger: Logger,
) {
  const expiredBefore = new Date(now);
  expiredBefore.setUTCDate(expiredBefore.getUTCDate() - UNCONFIRMED_DAYS);
  const inactiveSince = new Date(now);
  inactiveSince.setUTCFullYear(inactiveSince.getUTCFullYear() - INACTIVE_YEARS);

  try {
    const dropped = await leads.dropUnconfirmed(expiredBefore);
    const erased = await leads.deleteInactive(inactiveSince);
    if (dropped || erased) {
      logger.info("old contact data removed", { dropped, erased });
    }
  } catch (error) {
    logger.error("old contact data was not removed", { error });
  }
}
