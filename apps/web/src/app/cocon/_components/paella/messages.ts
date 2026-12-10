"use server";

import { getMessages } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

/**
 * The game's copy, fetched when the game opens. `SiteShell` keeps it out of
 * the messages every page carries.
 */
export async function paellaMessages(locale: Locale) {
  const { CoConPaella } = await getMessages({ locale });
  return { CoConPaella };
}
