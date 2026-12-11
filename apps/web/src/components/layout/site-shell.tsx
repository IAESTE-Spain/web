import type { ReactNode } from "react";
import { draftMode } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { env } from "@iaeste/env/web";
import { fontVariables } from "@iaeste/ui/lib/fonts";

import type { SiteSettings } from "@/lib/content";
import type { Site } from "@/lib/sites/registry";
import { Analytics } from "@/components/analytics/analytics";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { PreviewBar } from "@/components/preview/preview-bar";
import { localizedPath } from "@/lib/routes";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { absoluteUrl } from "@/lib/site";

/** The document every page renders in, around its site's header and footer. */
export async function SiteShell({
  locale,
  settings,
  publisher,
  tag,
  header,
  footer,
  children,
}: {
  locale: Locale;
  settings: SiteSettings;
  /** The site whose organisation the structured data names. */
  publisher: Site;
  /** What analytics files visits under. */
  tag: string;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const [t, draft, allMessages] = await Promise.all([
    getTranslations({ locale, namespace: "Layout" }),
    draftMode(),
    getMessages({ locale }),
  ]);
  // The CoCon game fetches its own copy when it opens.
  const { CoConPaella: _, ...messages } = allMessages;

  // `data-scroll-behavior` tells the router to skip the smooth scroll when it
  // scrolls a new page to the top, so pages open at their hero, not mid-way.
  return (
    <html lang={locale} className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-sky text-navy shadow-lift fixed top-3 left-3 z-50 -translate-y-24 rounded-full px-5 py-3 font-bold transition-transform focus-visible:translate-y-0"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider messages={messages}>
          {header}
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          {footer}
          <CookieBanner
            title={settings.cookieBanner?.title}
            text={settings.cookieBanner?.text}
            privacyHref={absoluteUrl(localizedPath(locale, "/privacy"))}
          />
          {draft.isEnabled ? <PreviewBar locale={locale} /> : null}
          <SmoothScroll />
        </NextIntlClientProvider>
        <JsonLd
          data={[
            organizationJsonLd(settings, publisher, locale),
            websiteJsonLd(publisher, locale),
          ]}
        />
        {env.UMAMI_URL && env.UMAMI_WEBSITE_ID && !draft.isEnabled ? (
          <Analytics
            src={new URL("/script.js", env.UMAMI_URL).href}
            websiteId={env.UMAMI_WEBSITE_ID}
            tag={tag}
          />
        ) : null}
      </body>
    </html>
  );
}
