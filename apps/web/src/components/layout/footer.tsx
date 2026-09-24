import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { SocialLink } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { loadSiteSettings } from "@/lib/content";
import { Lockup } from "../brand/logo";
import { footerNav } from "./nav";

const NETWORK_NAMES: Record<SocialLink["network"], string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  x: "X",
  tiktok: "TikTok",
  youtube: "YouTube",
};

export async function Footer({ locale }: { locale: Locale }) {
  const [t, settings] = await Promise.all([
    getTranslations({ locale }),
    loadSiteSettings(locale),
  ]);

  return (
    <footer className="on-night bg-night relative overflow-hidden">
      <div className="max-w-page px-gutter mx-auto grid gap-14 pt-20 pb-10 lg:grid-cols-[1.1fr_2fr] lg:gap-20">
        <div className="flex flex-col gap-8">
          <Lockup className="w-28" />
          <p className="max-w-sm text-white/75">
            {settings.footer.about ?? t("Footer.tagline")}
          </p>
          <address className="text-sm leading-relaxed text-white/70 not-italic">
            <span className="block font-bold text-white">
              {settings.office?.name ?? t("Contact.office")}
            </span>
            {settings.office?.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            {settings.emails.general ? (
              <a
                href={`mailto:${settings.emails.general}`}
                className="text-sky decoration-sky/40 hover:decoration-sky mt-2 inline-block font-semibold underline underline-offset-4"
              >
                {settings.emails.general}
              </a>
            ) : null}
          </address>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={t(`Footer.${group.title}`)}>
              <p className="text-sky text-sm font-semibold">
                {t(`Footer.${group.title}`)}
              </p>
              <ul className="mt-4 space-y-1">
                {group.items.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="inline-block py-1 text-white/80 transition-colors hover:text-white"
                    >
                      {t(`Nav.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="sm:col-span-3">
            <p className="text-sky text-sm font-semibold">
              {t("Footer.follow")}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {settings.socials.map((social) => (
                <li key={social.network}>
                  <a
                    href={social.url}
                    rel="me noopener"
                    className="inline-flex h-11 items-center rounded-full border border-white/20 px-4 text-sm font-semibold text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    {NETWORK_NAMES[social.network]}
                    <span className="sr-only">: {social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-page px-gutter mx-auto flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {settings.footer.legalName
            ? `© ${String(new Date().getFullYear())} ${settings.footer.legalName}`
            : t("Footer.rights", { year: new Date().getFullYear() })}
        </p>
        <p>
          <a
            href="https://iaeste.org"
            className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
          >
            {t("Footer.partOf")}
          </a>
        </p>
      </div>
    </footer>
  );
}
