import type { StaticPathname } from "@/i18n/routing";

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
