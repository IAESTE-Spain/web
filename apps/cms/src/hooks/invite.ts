import type { CollectionAfterChangeHook } from "payload";
import { formatAdminURL } from "payload/shared";

import { renderAccountInvitation } from "@iaeste/email";
import { env } from "@iaeste/env/cms";

import type { User } from "../payload-types";

/**
 * Tells a person whose account someone else just created where the panel is
 * and how to sign in: with the Google account of that email when Google
 * sign-in is set up, or with a link the login page sends to it. Accounts
 * created with nobody signed in (the first administrator, the seed) get no
 * email.
 */
export const inviteNewUser: CollectionAfterChangeHook<User> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== "create" || !req.user) return doc;

  const { payload } = req;
  const { routes, serverURL } = payload.config;
  const email = await renderAccountInvitation({
    panelUrl: formatAdminURL({ adminRoute: routes.admin, serverURL }),
    google: Boolean(env.CMS_GOOGLE_CLIENT_ID && env.CMS_GOOGLE_CLIENT_SECRET),
    siteUrl: env.WEB_PUBLIC_URL,
  });
  await payload.sendEmail({ to: doc.email, ...email });
  return doc;
};
