/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Link, Markdown, Text } from "@react-email/components";

import type { Locale } from "@iaeste/validators/locale";

import { EmailLayout } from "../components/layout";
import { colors, link, smallText } from "../theme";

export interface BroadcastEmailProps {
  locale: Locale;
  /** Used as the inbox preview line. */
  subject: string;
  /** Markdown, placeholders already filled in and escaped. */
  body: string;
  unsubscribeUrl: string;
  siteUrl: string;
}

const copy = {
  es: {
    reason:
      "Recibes este correo porque te suscribiste a las novedades de IAESTE España en nuestra web.",
    unsubscribe: "Darme de baja",
  },
  en: {
    reason:
      "You are receiving this email because you signed up for IAESTE Spain updates on our website.",
    unsubscribe: "Unsubscribe",
  },
  ca: {
    reason:
      "Reps aquest correu perquè et vas subscriure a les novetats d'IAESTE Espanya al nostre web.",
    unsubscribe: "Donar-me de baixa",
  },
} as const;

/**
 * `Markdown` renders with browser defaults. These bring it in line with the
 * rest of the templates.
 */
const markdownStyles = {
  h1: {
    color: colors.navy,
    fontSize: "24px",
    lineHeight: "32px",
    margin: "0 0 20px",
  },
  h2: {
    color: colors.navy,
    fontSize: "20px",
    lineHeight: "28px",
    margin: "28px 0 12px",
  },
  h3: {
    color: colors.ink,
    fontSize: "17px",
    lineHeight: "24px",
    margin: "24px 0 8px",
  },
  p: {
    color: colors.ink,
    fontSize: "16px",
    lineHeight: "26px",
    margin: "0 0 16px",
  },
  li: {
    color: colors.ink,
    fontSize: "16px",
    lineHeight: "26px",
    margin: "4px 0",
  },
  link,
  blockQuote: {
    borderLeft: `3px solid ${colors.line}`,
    color: colors.muted,
    margin: "16px 0",
    padding: "4px 0 4px 16px",
  },
  hr: { borderColor: colors.line, margin: "24px 0" },
};

/** Fixed frame around a message written in the CMS. */
export function BroadcastEmail({
  locale,
  subject,
  body,
  unsubscribeUrl,
  siteUrl,
}: BroadcastEmailProps) {
  const t = copy[locale];

  return (
    <EmailLayout
      locale={locale}
      preview={subject}
      siteUrl={siteUrl}
      footer={
        <Text style={smallText}>
          {t.reason}{" "}
          <Link href={unsubscribeUrl} style={{ ...link, color: colors.muted }}>
            {t.unsubscribe}
          </Link>
          .
        </Text>
      }
    >
      <Markdown markdownCustomStyles={markdownStyles}>{body}</Markdown>
    </EmailLayout>
  );
}
