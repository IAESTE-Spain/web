import type {
  Audience,
  GlobalPageKey,
  HomePage,
  ListItem,
  Locale,
  Media,
  PageSection,
  RichText,
  SiteSettings,
  StaticPage,
} from "../types";
import type { MapContext } from "./shared";
import type {
  Maybe,
  WireAbout,
  WireAudienceCard,
  WireAudiencePage,
  WireCoCon,
  WireContact,
  WireGlobalBase,
  WireHero,
  WireHome,
  WireItem,
  WireJoin,
  WireLegal,
  WireLegalText,
  WireSection,
  WireSiteSettings,
} from "./wire";
import { timeZone } from "@/i18n/routing";
import { SITE_NAMES } from "@/lib/site-name";
import { mapCoCon } from "./cocon";
import { LABELS } from "./labels";
import { lexicalToBlocks, textToBlocks } from "./lexical";
import { mapLink } from "./links";
import { mapMedia } from "./media";
import { compact, mapClosing, mapIntro, mapSeo, mapStats, str } from "./shared";
import { mapSocials } from "./socials";

/** Which CMS global holds each fixed page. */
export const PAGE_GLOBALS: Record<GlobalPageKey, string> = {
  about: "about",
  students: "students",
  companies: "companies",
  universities: "universities",
  "get-involved": "join",
  cocon: "cocon",
  contact: "contact",
  privacy: "legal",
  cookies: "legal",
  "legal-notice": "legal",
};

export function mapHero(wire: Maybe<WireHero>, ctx: MapContext) {
  return compact({
    eyebrow: str(wire?.eyebrow),
    title: str(wire?.heading) ?? "",
    lead: str(wire?.subheading),
    image: mapMedia(wire?.image, ctx.mediaOrigin),
    primary: mapLink(wire?.primaryCta),
    secondary: mapLink(wire?.secondaryCta),
  });
}

const updatedAt = (doc: {
  updatedAt?: Maybe<string>;
  createdAt?: Maybe<string>;
}) => doc.updatedAt ?? doc.createdAt ?? "";

const AUDIENCE_ROUTES = {
  students: "/students",
  companies: "/companies",
  universities: "/universities",
} as const;

function audience(
  key: keyof typeof AUDIENCE_ROUTES,
  card: Maybe<WireAudienceCard>,
  ctx: MapContext,
): Audience[] {
  const title = str(card?.title);
  if (!title) return [];
  return [
    compact({
      key,
      title,
      summary: str(card?.body) ?? "",
      href: AUDIENCE_ROUTES[key],
      cta: str(card?.linkLabel),
      image: mapMedia(card?.image, ctx.mediaOrigin),
    }),
  ];
}

export function mapHome(wire: WireHome, ctx: MapContext): HomePage {
  const heroContent = mapHero(wire.hero, ctx);
  const about = mapIntro(wire.about);
  const aboutLabel = str(wire.about?.linkLabel);
  const cards = wire.audiences;

  return compact({
    hero: heroContent,
    facts: mapStats(wire.stats),
    audiences: compact({
      title: str(cards?.heading),
      lead: str(cards?.intro),
      items: [
        ...audience("students", cards?.students, ctx),
        ...audience("companies", cards?.companies, ctx),
        ...audience("universities", cards?.universities, ctx),
      ],
    }),
    about: about
      ? {
          ...about,
          ...(aboutLabel
            ? { link: { label: aboutLabel, href: "/about" } }
            : {}),
        }
      : undefined,
    network: mapIntro(wire.network),
    experiences: mapIntro(wire.experiences),
    events: mapIntro(wire.events),
    cta: mapClosing(wire.cta, ctx),
    seo: mapSeo(wire.seo, ctx),
    updatedAt: updatedAt(wire),
  });
}

export function mapItems(values: Maybe<WireItem[]>): ListItem[] {
  return (values ?? []).flatMap((item) => {
    const title = str(item.title);
    if (!title) return [];
    const description = str(item.description);
    return [description ? { title, description } : { title }];
  });
}

/** A list section; skipped when it has no heading or no items. */
function listSection(
  id: string,
  style: "cards" | "steps" | "timeline" | "bullets",
  section: Maybe<WireSection>,
  values: ListItem[],
): PageSection[] {
  const intro = mapIntro(section);
  if (!intro || values.length === 0) return [];
  return [
    compact({
      kind: "list" as const,
      id,
      heading: intro.title,
      intro: intro.lead,
      style,
      items: values,
    }),
  ];
}

/** A text section; skipped when it has no body. */
function textSection(
  id: string,
  heading: Maybe<string>,
  body: RichText,
  image?: Media,
): PageSection[] {
  if (body.length === 0) return [];
  return [
    compact({
      kind: "text" as const,
      id,
      heading: str(heading),
      body,
      image,
    }),
  ];
}

function basePage(
  key: GlobalPageKey,
  wire: WireGlobalBase,
  ctx: MapContext,
): StaticPage {
  const { title, lead, eyebrow, image, primary, secondary } = mapHero(
    wire.hero,
    ctx,
  );
  return compact({
    key,
    eyebrow,
    title,
    lead: lead ?? "",
    heroImage: image,
    cta: primary,
    secondaryCta: secondary,
    sections: [],
    seo: mapSeo(wire.seo, ctx),
    updatedAt: updatedAt(wire),
  });
}

function mapAudiencePage(
  key: "students" | "companies" | "universities",
  wire: WireAudiencePage,
  ctx: MapContext,
): StaticPage {
  const logos = (wire.sponsorship?.logos ?? []).flatMap((logo) => {
    const media = mapMedia(logo, ctx.mediaOrigin);
    return media ? [media] : [];
  });
  const sponsorship = mapIntro(wire.sponsorship);
  return compact({
    ...basePage(key, wire, ctx),
    sections: [
      ...listSection(
        "benefits",
        "cards",
        wire.benefits,
        mapItems(wire.benefits?.items),
      ),
      ...listSection(
        "process",
        "steps",
        wire.process,
        mapItems(wire.process?.steps),
      ),
      ...textSection(
        "details",
        wire.details?.heading,
        lexicalToBlocks(wire.details?.body, ctx.mediaOrigin),
      ),
      ...(sponsorship && (logos.length > 0 || sponsorship.lead)
        ? [
            compact({
              kind: "logos" as const,
              id: "sponsorship",
              heading: sponsorship.title,
              intro: sponsorship.lead,
              logos,
            }),
          ]
        : []),
    ],
    facts: mapStats(wire.stats),
    faq: mapIntro(wire.faq),
    closing: mapClosing(wire.cta, ctx),
  });
}

function mapAbout(wire: WireAbout, ctx: MapContext): StaticPage {
  const milestones: ListItem[] = (wire.milestones ?? []).flatMap((entry) => {
    const title = str(entry.title);
    if (!title) return [];
    const description = str(entry.description);
    return [
      compact({
        label: entry.year ? String(entry.year) : undefined,
        title,
        description,
      }),
    ];
  });
  return compact({
    ...basePage("about", wire, ctx),
    sections: [
      ...textSection(
        "who-we-are",
        wire.whoWeAre?.heading,
        lexicalToBlocks(wire.whoWeAre?.body, ctx.mediaOrigin),
        mapMedia(wire.whoWeAre?.image, ctx.mediaOrigin),
      ),
      ...listSection(
        "history",
        "timeline",
        { heading: LABELS[ctx.locale].history },
        milestones,
      ),
      ...textSection(
        "mission",
        wire.mission?.heading,
        textToBlocks(wire.mission?.body),
      ),
      ...textSection(
        "vision",
        wire.vision?.heading,
        textToBlocks(wire.vision?.body),
      ),
      ...listSection(
        "values",
        "cards",
        wire.values,
        mapItems(wire.values?.items),
      ),
    ],
    facts: mapStats(wire.stats),
    team: mapIntro(wire.team),
  });
}

function mapJoin(wire: WireJoin, ctx: MapContext): StaticPage {
  return compact({
    ...basePage("get-involved", wire, ctx),
    sections: [
      ...listSection(
        "volunteer",
        "cards",
        wire.volunteer,
        mapItems(wire.volunteer?.items),
      ),
      ...listSection(
        "start-committee",
        "steps",
        wire.startCommittee,
        mapItems(wire.startCommittee?.steps),
      ),
    ],
    network: mapIntro(wire.network),
    closing: mapClosing(wire.cta, ctx),
  });
}

function mapContact(wire: WireContact, ctx: MapContext): StaticPage {
  const channels = (wire.channels ?? []).flatMap((channel) => {
    const label = str(channel.label);
    const email = str(channel.email);
    if (!label || !email) return [];
    const description = str(channel.description);
    return [description ? { label, email, description } : { label, email }];
  });
  return compact({
    ...basePage("contact", wire, ctx),
    channels: channels.length > 0 ? channels : undefined,
    form: mapIntro(wire.form),
  });
}

type LegalPageKey = "privacy" | "cookies" | "legal-notice";

function updatedLine(text: Maybe<WireLegalText>, locale: Locale) {
  const date = str(text?.updatedOn);
  if (!date) return undefined;
  const formatted = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone,
  }).format(new Date(date));
  return `${LABELS[locale].updated} ${formatted}`;
}

function mapLegal(
  key: LegalPageKey,
  wire: WireLegal,
  ctx: MapContext,
): StaticPage {
  const text = key === "legal-notice" ? wire.legalNotice : wire[key];
  return compact({
    key,
    eyebrow: updatedLine(text, ctx.locale),
    title: str(text?.title) ?? LABELS[ctx.locale][key],
    lead: "",
    sections: textSection(
      key,
      undefined,
      lexicalToBlocks(text?.body, ctx.mediaOrigin),
    ),
    // The global's SEO fields describe the privacy policy.
    seo: key === "privacy" ? mapSeo(wire.seo, ctx) : undefined,
    updatedAt: updatedAt(wire),
  });
}

/** Maps the global behind a fixed page (see `PAGE_GLOBALS`). */
export function mapStaticPage(
  key: GlobalPageKey,
  wire: WireAudiencePage &
    WireAbout &
    WireJoin &
    WireCoCon &
    WireContact &
    WireLegal,
  ctx: MapContext,
): StaticPage {
  switch (key) {
    case "students":
    case "companies":
    case "universities":
      return mapAudiencePage(key, wire, ctx);
    case "about":
      return mapAbout(wire, ctx);
    case "get-involved":
      return mapJoin(wire, ctx);
    case "cocon":
      return mapCoCon(basePage("cocon", wire, ctx), wire, ctx);
    case "contact":
      return mapContact(wire, ctx);
    case "privacy":
    case "cookies":
    case "legal-notice":
      return mapLegal(key, wire, ctx);
  }
}

export function mapSettings(
  settings: WireSiteSettings,
  contact: WireContact | null,
  ctx: MapContext,
): SiteSettings {
  const socials = mapSocials(settings.socials);
  const lines = (contact?.office?.address ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const officeName = str(contact?.office?.name);
  const emails = settings.emails;

  return compact({
    name: SITE_NAMES[ctx.locale],
    description:
      str(settings.seo?.description) ?? str(settings.footer?.about) ?? "",
    emails: compact({
      general: str(emails?.general) ?? "",
      companies: str(emails?.companies),
      students: str(emails?.students),
      universities: str(emails?.universities),
    }),
    socials,
    applicationUrl: str(settings.applicationUrl),
    footer: compact({
      about: str(settings.footer?.about),
      legalName: str(settings.footer?.legalName),
    }),
    cookieBanner: compact({
      title: str(settings.cookieBanner?.title),
      text: str(settings.cookieBanner?.text),
    }),
    office:
      lines.length > 0 || officeName
        ? compact({ name: officeName, lines })
        : undefined,
    image: mapMedia(settings.seo?.image, ctx.mediaOrigin),
  });
}
