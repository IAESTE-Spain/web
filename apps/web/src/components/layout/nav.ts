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
  | "privacy";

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
  { key: "getInvolved", href: "/get-involved" },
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
      { key: "getInvolved", href: "/get-involved" },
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
      { key: "privacy", href: "/privacy" },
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
  "relative block rounded-full px-3 py-2 text-[0.9375rem] font-semibold transition-colors",
  "after:bg-sky after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-(--ease-out-expo)",
  "hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
].join(" ");

/**
 * A link in the header or the menu, with its label already translated: a
 * page of the current site, or an absolute URL on another one.
 */
export type MenuLink =
  | { key: string; label: string; route: StaticPathname }
  | { key: string; label: string; url: string };

/** A titled group of links in the menu; the title may link somewhere too. */
export interface MenuGroup {
  title: string;
  href?: string;
  links: MenuLink[];
}

/** The header's main action, on the current site. */
export interface MenuAction {
  label: string;
  href: { pathname: StaticPathname; hash?: string };
}
