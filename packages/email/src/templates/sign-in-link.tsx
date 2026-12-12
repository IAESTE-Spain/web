/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Link, Text } from "@react-email/components";

import { CallToAction } from "../components/cta";
import { EmailLayout } from "../components/layout";
import { link, smallText, text } from "../theme";

export interface SignInLinkProps {
  signInUrl: string;
  /** How long the link works. */
  expiresInMinutes: number;
  siteUrl: string;
}

export const signInLinkSubject =
  "Tu enlace para entrar en el panel de IAESTE Spain";

/** The one-time link the CMS login page sends. The admin is Spanish only. */
export function SignInLinkEmail({
  signInUrl,
  expiresInMinutes,
  siteUrl,
}: SignInLinkProps) {
  return (
    <EmailLayout
      locale="es"
      subject={signInLinkSubject}
      preview={`Funciona una vez, durante ${expiresInMinutes} minutos.`}
      siteUrl={siteUrl}
      eyebrow="Panel de contenidos"
      title="Entra en el panel"
    >
      <Text style={text}>
        Pulsa el botón para entrar en el panel de contenidos de IAESTE Spain.
      </Text>
      <CallToAction href={signInUrl}>Entrar en el panel</CallToAction>
      <Text style={smallText}>
        El enlace funciona una vez, durante {expiresInMinutes} minutos. Si el
        botón no funciona, copia esta dirección en el navegador:
      </Text>
      <Text style={{ ...smallText, wordBreak: "break-all" }}>
        <Link href={signInUrl} style={{ ...link, fontWeight: 400 }}>
          {signInUrl}
        </Link>
      </Text>
      <Text style={{ ...smallText, marginTop: "16px" }}>
        Si no lo has pedido tú, ignora este correo.
      </Text>
    </EmailLayout>
  );
}
