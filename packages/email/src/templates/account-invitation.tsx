/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Text } from "@react-email/components";

import { CallToAction } from "../components/cta";
import { EmailLayout } from "../components/layout";
import { text } from "../theme";

export interface AccountInvitationProps {
  panelUrl: string;
  /** Whether the login page offers «Entrar con Google». */
  google: boolean;
  siteUrl: string;
}

export const accountInvitationSubject = "Tu cuenta en el panel de IAESTE Spain";

/**
 * Sent to a person whose CMS account someone else created, saying how to
 * sign in. The admin is Spanish only.
 */
export function AccountInvitationEmail({
  panelUrl,
  google,
  siteUrl,
}: AccountInvitationProps) {
  return (
    <EmailLayout
      locale="es"
      subject={accountInvitationSubject}
      preview="Entras sin contraseña, con un enlace que te llega al correo."
      siteUrl={siteUrl}
      eyebrow="Panel de contenidos"
      title="Ya tienes cuenta en el panel"
    >
      <Text style={text}>
        Te han creado una cuenta en el panel de contenidos de IAESTE Spain con
        este correo.
      </Text>
      <Text style={text}>
        {google
          ? "Si este correo es una cuenta de Google, pulsa «Entrar con Google». Si no, escribe el correo y pulsa «Enviarme un enlace»"
          : "Escribe el correo y pulsa «Enviarme un enlace»"}
        : te llega un enlace para entrar, sin contraseña.
      </Text>
      <CallToAction href={panelUrl}>Ir al panel</CallToAction>
    </EmailLayout>
  );
}
