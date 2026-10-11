import type { CollectionAfterChangeHook } from "payload";
import { formatAdminURL } from "payload/shared";

import type { User } from "../payload-types";

/** How long the link in an invitation lets the person choose a password. */
const INVITATION_DAYS = 7;

/**
 * Emails a person whose account someone else just created a link to choose
 * their own password. The link is Payload's password-reset link, so the reset
 * page sets the password and signs them in. Accounts created with nobody
 * signed in (the first administrator, the seed) get no email.
 */
export const inviteNewUser: CollectionAfterChangeHook<User> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== "create" || !req.user) return doc;

  const { payload } = req;
  const token = await payload.forgotPassword({
    collection: "users",
    data: { email: doc.email },
    disableEmail: true,
    expiration: INVITATION_DAYS * 24 * 60 * 60 * 1000,
    req,
  });
  const { routes, admin, serverURL } = payload.config;
  const panel = formatAdminURL({ adminRoute: routes.admin, serverURL });
  const link = formatAdminURL({
    adminRoute: routes.admin,
    path: `${admin.routes.reset}/${token}`,
    serverURL,
  });

  await payload.sendEmail({
    to: doc.email,
    subject: "Tu cuenta en el panel de IAESTE Spain",
    html: `<p>Te han creado una cuenta en el panel de contenidos de IAESTE Spain con este correo.</p>
<p>Abre este enlace y elige tu contraseña. El enlace caduca en ${INVITATION_DAYS} días.</p>
<p><a href="${link}">${link}</a></p>
<p>El panel está en <a href="${panel}">${panel}</a>. Si el enlace ha caducado, pulsa «¿Olvidaste tu contraseña?» en la pantalla de acceso.</p>`,
  });
  return doc;
};
