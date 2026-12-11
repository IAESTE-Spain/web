import type { StaticPathname } from "@/i18n/routing";
import { isNationalOnly } from "@/lib/sites/routes";

type NavKey =
  | "students"
  | "companies"
  | "universities"
  | "experiences"
  | "committees"
  | "getInvolved"
  | "about"
  | "blog"
  | "events"
  | "faq"
  | "contact"
  | "privacy"
  | "cookies"
  | "legalNotice"
  | "brand";

export interface NavItem {
  key: NavKey;
  href: StaticPathname;
}

/** The main destinations: the header on large screens, the top of the menu. */
export const primaryNav: NavItem[] = [
  { key: "students", href: "/students" },
  { key: "companies", href: "/companies" },
  { key: "universities", href: "/universities" },
  { key: "experiences", href: "/experiences" },
  { key: "committees", href: "/committees" },
];

/** Everything else, listed small under the main destinations in the menu. */
export const secondaryNav: NavItem[] = [
  { key: "about", href: "/about" },
  { key: "events", href: "/events" },
  { key: "blog", href: "/blog" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
  { key: "privacy", href: "/privacy" },
];

/** The legal pages, which every site's footer links to. */
export const legalNav = [
  { key: "privacy", href: "/privacy" },
  { key: "cookies", href: "/cookies" },
  { key: "legalNotice", href: "/legal-notice" },
] as const satisfies NavItem[];

/** Footer columns. */
export const footerNav: {
  title: "programme" | "network" | "organisation";
  items: NavItem[];
}[] = [
  {
    title: "programme",
    items: [
      { key: "students", href: "/students" },
      { key: "companies", href: "/companies" },
      { key: "universities", href: "/universities" },
      { key: "faq", href: "/faq" },
    ],
  },
  {
    title: "network",
    items: [
      { key: "committees", href: "/committees" },
      { key: "experiences", href: "/experiences" },
      { key: "events", href: "/events" },
    ],
  },
  {
    title: "organisation",
    items: [
      { key: "about", href: "/about" },
      { key: "blog", href: "/blog" },
      { key: "contact", href: "/contact" },
      { key: "brand", href: "/brand" },
      ...legalNav,
    ],
  },
];

/** The pages a committee's site has, in the order its header lists them. */
export const committeeNav: NavItem[] = (
  [
    { key: "about", href: "/about" },
    { key: "events", href: "/events" },
    { key: "experiences", href: "/experiences" },
    { key: "blog", href: "/blog" },
    { key: "getInvolved", href: "/get-involved" },
  ] satisfies NavItem[]
).filter((item) => !isNationalOnly(item.href));

/**
 * National pages a committee's site links to on the national origin: the
 * programme, as the national footer groups it.
 */
export const programmeNav: NavItem[] =
  footerNav.find((group) => group.title === "programme")?.items ?? [];

/** The look of a header link; the current page keeps its underline. */
export const navLinkClass = [
  "relative block rounded-full px-3 py-2 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors",
  "after:bg-white after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-(--ease-out-expo)",
  "hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
].join(" ");

/**
 * A link in the header or the menu, with its label already translated: a
 * page of the current site, one of its committee's own pages (by slug), or
 * a URL: another site's, or a section of the current page (`#programme`).
 */
export type MenuLink =
  | { key: string; label: string; route: StaticPathname }
  | { key: string; label: string; page: string }
  | { key: string; label: string; url: string };

/** Where a link to a page of the current site goes, for `Link`. */
export type SiteHref =
  StaticPathname | { pathname: "/[slug]"; params: { slug: string } };

export const pageHref = (slug: string): SiteHref => ({
  pathname: "/[slug]",
  params: { slug },
});

/**
 * The committee's pages with its own pages after «about», where they read
 * as more about the committee, before what it does and the way to join.
 */
export function withCommitteePages(
  links: MenuLink[],
  pages: { title: string; slug: string }[],
): MenuLink[] {
  const own = pages.map((page): MenuLink => ({
    key: `page-${page.slug}`,
    label: page.title,
    page: page.slug,
  }));
  const about = links.findIndex((link) => link.key === "about") + 1;
  return [...links.slice(0, about), ...own, ...links.slice(about)];
}

/** A titled group of links in the menu; the title may link somewhere too. */
export interface MenuGroup {
  title: string;
  href?: string;
  links: MenuLink[];
}

/** The header's main action: an internal route (`/students#info`) or a URL. */
export interface MenuAction {
  label: string;
  href: string;
}
