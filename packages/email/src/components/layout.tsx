/** @jsxRuntime automatic */
/** @jsxImportSource react */
import type { CSSProperties, ReactNode } from "react";
import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

import type { Locale } from "@iaeste/validators/locale";

import { colors, fontFamily, radius } from "../theme";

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

const gutter = "36px";

/**
 * Phone layout, for clients that read a stylesheet (Apple Mail, the Gmail
 * apps); the rest keep the inline desktop layout, which still fits a phone.
 * `.gutter` narrows a band's side padding; `.stack` puts table columns one
 * under the other, and `.stack-head` and `.stack-tail` close the gap between
 * the first column and the one under it.
 */
const phoneStyles = `
@media only screen and (max-width: 480px) {
  .gutter { padding-left: 20px !important; padding-right: 20px !important; }
  .stack { display: block !important; width: 100% !important; padding-left: 0 !important; padding-right: 0 !important; }
  .stack-head { padding-bottom: 0 !important; }
  .stack-tail { padding-top: 2px !important; }
}
`;

/** A link on the night footer, in the site's sky blue. */
export const footerLink: CSSProperties = {
  color: colors.sky,
  fontWeight: 600,
  textDecoration: "underline",
};

export interface EmailLayoutProps {
  locale: Locale;
  /** The subject line, which names the message for assistive technology. */
  subject: string;
  /** Inbox preview line shown after the subject. */
  preview: string;
  /** Public site origin: the logo images and the footer link live there. */
  siteUrl: string;
  /** The email's heading, set large on the blue band. */
  title?: string;
  /** A short label in a white chip above the title. */
  eyebrow?: string;
  /** The eyebrow's language, when it is not the email's own. */
  eyebrowLang?: string;
  /** Fine print under the footer, such as the unsubscribe notice. */
  footnote?: ReactNode;
  children: ReactNode;
}

/**
 * The site's header signature: the white emblem, the IAESTE wordmark and
 * the country under it. Images are PNG because Gmail and Outlook do not show
 * SVG; if a client blocks images, the alt text keeps the name readable. The
 * plain-text part leaves it out: the footer already names the sender.
 */
function Signature({ siteUrl, country }: { siteUrl: string; country: string }) {
  const image = (file: string) => new URL(`/brand/email/${file}`, siteUrl).href;
  return (
    <Link
      href={siteUrl}
      data-skip-in-text={true}
      style={{ textDecoration: "none" }}
    >
      <Row>
        <Column style={{ width: "40px", paddingRight: "10px" }}>
          <Img
            src={image("emblem-white.png")}
            alt=""
            width="40"
            height="43"
            style={{ display: "block" }}
          />
        </Column>
        <Column>
          <Img
            src={image("wordmark-white.png")}
            alt="IAESTE"
            width="96"
            height="24"
            style={{
              color: colors.white,
              display: "block",
              fontSize: "22px",
              fontWeight: 700,
            }}
          />
          <Text
            style={{
              color: colors.white,
              fontSize: "13px",
              fontWeight: 600,
              lineHeight: "16px",
              margin: "2px 0 0",
            }}
          >
            {country}
          </Text>
        </Column>
      </Row>
    </Link>
  );
}

/**
 * Frame shared by every email, after the site: a blue band with the
 * signature and the heading, a white body, and the night footer.
 */
export function EmailLayout({
  locale,
  subject,
  preview,
  siteUrl,
  title,
  eyebrow,
  eyebrowLang,
  footnote,
  children,
}: EmailLayoutProps) {
  const t = copy[locale];
  const siteLabel = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <Html lang={locale}>
      <Head>
        <title>{subject}</title>
        {/* Keeps clients that recolour emails from inverting the brand bands. */}
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <style>{phoneStyles}</style>
      </Head>
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: colors.paperDeep,
          fontFamily,
          margin: 0,
          padding: "32px 12px",
        }}
      >
        {/*
         * Webmail shows the email inside its own page, which has its own
         * `main`, so the email is an article named after its subject.
         */}
        <div role="article" aria-roledescription="email" aria-label={subject}>
          <Container
            style={{
              backgroundColor: colors.white,
              borderRadius: radius,
              boxShadow: "0 10px 28px -12px rgba(0, 24, 42, 0.2)",
              maxWidth: "600px",
              overflow: "hidden",
            }}
          >
            <Section
              className="gutter"
              style={{
                backgroundColor: colors.blueDeep,
                backgroundImage: `linear-gradient(120deg, ${colors.blueDeep} 0%, ${colors.blueSecondary} 100%)`,
                padding: title ? `28px ${gutter} 36px` : `24px ${gutter}`,
              }}
            >
              <Signature siteUrl={siteUrl} country={t.country} />
              {title ? (
                <>
                  {eyebrow ? (
                    <Text style={{ margin: "40px 0 14px", lineHeight: "20px" }}>
                      <span
                        lang={eyebrowLang}
                        style={{
                          backgroundColor: colors.white,
                          borderRadius: "999px",
                          color: colors.blueStrong,
                          fontSize: "13px",
                          fontWeight: 700,
                          padding: "5px 12px",
                        }}
                      >
                        {eyebrow}
                      </span>
                    </Text>
                  ) : null}
                  <Heading
                    as="h1"
                    style={{
                      color: colors.white,
                      fontSize: "34px",
                      fontWeight: 600,
                      letterSpacing: "-0.015em",
                      lineHeight: "38px",
                      margin: eyebrow ? 0 : "40px 0 0",
                    }}
                  >
                    {title}
                  </Heading>
                </>
              ) : null}
            </Section>
            <Section
              className="gutter"
              style={{ padding: `36px ${gutter} 20px` }}
            >
              {children}
            </Section>
            <Section
              className="gutter"
              style={{
                backgroundColor: colors.night,
                padding: `28px ${gutter} 30px`,
              }}
            >
              <Text
                style={{
                  color: colors.white,
                  fontSize: "15px",
                  fontWeight: 600,
                  lineHeight: "22px",
                  margin: 0,
                }}
              >
                IAESTE {t.country}
              </Text>
              <Text
                style={{
                  color: colors.onNight,
                  fontSize: "14px",
                  lineHeight: "22px",
                  margin: "0 0 10px",
                }}
              >
                {t.tagline}
              </Text>
              <Text style={{ fontSize: "14px", lineHeight: "22px", margin: 0 }}>
                <Link href={siteUrl} style={footerLink}>
                  {siteLabel}
                </Link>
              </Text>
              {footnote ? (
                <Text
                  style={{
                    borderTop: "1px solid #192E3F",
                    color: colors.onNightMuted,
                    fontSize: "13px",
                    lineHeight: "20px",
                    margin: "22px 0 0",
                    paddingTop: "18px",
                  }}
                >
                  {footnote}
                </Text>
              ) : null}
            </Section>
          </Container>
        </div>
      </Body>
    </Html>
  );
}
