import type { CollectionAfterChangeHook } from "payload";
import { formatAdminURL } from "payload/shared";

import type { User } from "../payload-types";

/**
 * Tells a person whose account someone else just created where the panel is
 * and how to sign in: with the Google account of that email, or with a link
 * the login page sends to it. Accounts created with nobody signed in (the
 * first administrator, the seed) get no email.
 */
export const inviteNewUser: CollectionAfterChangeHook<User> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== "create" || !req.user) return doc;

  const { payload } = req;
  const { routes, serverURL } = payload.config;
  const panel = formatAdminURL({ adminRoute: routes.admin, serverURL });

  await payload.sendEmail({
    to: doc.email,
    subject: "Tu cuenta en el panel de IAESTE Spain",
    html: `<p>Te han creado una cuenta en el panel de contenidos de IAESTE Spain con este correo.</p>
<p>Entra en <a href="${panel}">${panel}</a>. Si este correo es una cuenta de Google, pulsa «Entrar con Google». Si no, escribe el correo y pulsa «Enviarme un enlace»: te llega un enlace para entrar, sin contraseña.</p>`,
  });
  return doc;
};
