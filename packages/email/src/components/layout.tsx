/** @jsxRuntime automatic */
/** @jsxImportSource react */
import type { ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

import type { Locale } from "@iaeste/validators/locale";

import { colors, fontFamily, link, smallText } from "../theme";

const copy = {
  es: {
    country: "España",
    tagline: "Prácticas técnicas remuneradas en el extranjero",
  },
  en: {
    country: "Spain",
    tagline: "Paid technical internships abroad",
  },
  ca: {
    country: "Espanya",
    tagline: "Pràctiques tècniques remunerades a l'estranger",
  },
} satisfies Record<Locale, Record<string, string>>;

export interface EmailLayoutProps {
  locale: Locale;
  /** Inbox preview line shown after the subject. */
  preview: string;
  /** Public site origin, for the footer link. */
  siteUrl: string;
  /** Extra footer content, such as the unsubscribe notice. */
  footer?: ReactNode;
  children: ReactNode;
}

/** Frame shared by every email: navy masthead, white card, quiet footer. */
export function EmailLayout({
  locale,
  preview,
  siteUrl,
  footer,
  children,
}: EmailLayoutProps) {
  const t = copy[locale];
  const siteLabel = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <Html lang={locale}>
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: colors.canvas,
          fontFamily,
          margin: 0,
          padding: "32px 12px",
        }}
      >
        <Container
          style={{
            backgroundColor: colors.white,
            borderRadius: "8px",
            maxWidth: "560px",
            overflow: "hidden",
          }}
        >
          <Section
            style={{ backgroundColor: colors.navy, padding: "20px 32px" }}
          >
            <Text
              style={{
                color: colors.white,
                fontSize: "20px",
                fontWeight: 800,
                letterSpacing: "0.04em",
                lineHeight: "24px",
                margin: 0,
              }}
            >
              IAESTE{" "}
              <span style={{ fontWeight: 400, letterSpacing: 0 }}>
                {t.country}
              </span>
            </Text>
          </Section>
          <Section style={{ padding: "32px" }}>{children}</Section>
          <Section
            style={{
              borderTop: `1px solid ${colors.line}`,
              padding: "20px 32px 24px",
            }}
          >
            {footer}
            <Text style={smallText}>
              IAESTE {t.country} · {t.tagline} ·{" "}
              <Link href={siteUrl} style={{ ...link, color: colors.muted }}>
                {siteLabel}
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
