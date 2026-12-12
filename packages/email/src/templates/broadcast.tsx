/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Link, Markdown } from "@react-email/components";

import type { Locale } from "@iaeste/validators/locale";

import { EmailLayout, footerLink } from "../components/layout";
import { colors, heading, link, radius, text } from "../theme";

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
    ...heading,
    fontSize: "30px",
    lineHeight: "34px",
    margin: "0 0 20px",
  },
  h2: heading,
  h3: {
    ...heading,
    fontSize: "18px",
    lineHeight: "24px",
    margin: "24px 0 8px",
  },
  p: text,
  li: { ...text, margin: "4px 0" },
  link,
  blockQuote: {
    ...text,
    backgroundColor: colors.paper,
    borderLeft: `3px solid ${colors.sky}`,
    borderRadius: `0 ${radius} ${radius} 0`,
    color: colors.navy,
    margin: "20px 0",
    // The quoted paragraph keeps its own 16px bottom margin; any bottom
    // padding stops it collapsing out of the box.
    padding: "16px 18px 2px",
  },
  hr: {
    border: "none",
    borderTop: `1px solid ${colors.line}`,
    margin: "28px 0",
  },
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
      subject={subject}
      preview={subject}
      siteUrl={siteUrl}
      footnote={
        <>
          {t.reason}{" "}
          <Link href={unsubscribeUrl} style={footerLink}>
            {t.unsubscribe}
          </Link>
          .
        </>
      }
    >
      <Markdown markdownCustomStyles={markdownStyles}>{body}</Markdown>
    </EmailLayout>
  );
}
