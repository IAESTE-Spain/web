/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Link, Text } from "@react-email/components";

import type { Locale } from "@iaeste/validators/locale";

import { CallToAction } from "../components/cta";
import { EmailLayout } from "../components/layout";
import { link, smallText, text } from "../theme";

export interface LeadConfirmationProps {
  locale: Locale;
  name: string;
  confirmUrl: string;
  /** How long the link stays valid. */
  expiresInDays: number;
  siteUrl: string;
}

const copy = {
  es: {
    subject: "Confirma tu correo para recibir noticias de IAESTE",
    preview: "Un clic y te avisamos de nuevas prácticas y convocatorias.",
    heading: "Confirma tu correo",
    greeting: (name: string) => `Hola, ${name}:`,
    intro:
      "Gracias por tu interés en IAESTE. Confirma tu dirección y te avisaremos de nuevas convocatorias, plazas de prácticas y actividades del comité más cercano.",
    action: "Confirmar mi correo",
    expiry: (days: number) =>
      `El enlace caduca en ${days} días. Si el botón no funciona, copia esta dirección en el navegador:`,
    ignore:
      "Si no has rellenado ningún formulario en nuestra web, ignora este correo: no te escribiremos más.",
  },
  en: {
    subject: "Confirm your email to hear from IAESTE",
    preview: "One click and we will let you know about new internships.",
    heading: "Confirm your email",
    greeting: (name: string) => `Hi ${name},`,
    intro:
      "Thanks for your interest in IAESTE. Confirm your address and we will let you know about new calls, internship offers and what your nearest committee is up to.",
    action: "Confirm my email",
    expiry: (days: number) =>
      `The link expires in ${days} days. If the button does not work, paste this address into your browser:`,
    ignore:
      "If you did not fill in a form on our website, ignore this email and you will not hear from us again.",
  },
  ca: {
    subject: "Confirma el teu correu per rebre notícies d'IAESTE",
    preview: "Un clic i t'avisarem de noves pràctiques i convocatòries.",
    heading: "Confirma el teu correu",
    greeting: (name: string) => `Hola, ${name}:`,
    intro:
      "Gràcies pel teu interès en IAESTE. Confirma la teva adreça i t'avisarem de noves convocatòries, places de pràctiques i activitats del comitè més proper.",
    action: "Confirmar el meu correu",
    expiry: (days: number) =>
      `L'enllaç caduca d'aquí a ${days} dies. Si el botó no funciona, copia aquesta adreça al navegador:`,
    ignore:
      "Si no has omplert cap formulari al nostre web, ignora aquest correu i no t'escriurem més.",
  },
} as const;

export function leadConfirmationSubject(locale: Locale): string {
  return copy[locale].subject;
}

/** Double opt-in: sent after the lead form, in the visitor's language. */
export function LeadConfirmationEmail({
  locale,
  name,
  confirmUrl,
  expiresInDays,
  siteUrl,
}: LeadConfirmationProps) {
  const t = copy[locale];

  return (
    <EmailLayout
      locale={locale}
      subject={t.subject}
      preview={t.preview}
      siteUrl={siteUrl}
      eyebrow="Work · Experience · Discover"
      eyebrowLang="en"
      title={t.heading}
    >
      <Text style={text}>{t.greeting(name)}</Text>
      <Text style={text}>{t.intro}</Text>
      <CallToAction href={confirmUrl}>{t.action}</CallToAction>
      <Text style={smallText}>{t.expiry(expiresInDays)}</Text>
      <Text style={{ ...smallText, wordBreak: "break-all" }}>
        <Link href={confirmUrl} style={{ ...link, fontWeight: 400 }}>
          {confirmUrl}
        </Link>
      </Text>
      <Text style={{ ...smallText, marginTop: "16px" }}>{t.ignore}</Text>
    </EmailLayout>
  );
}
