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

/** Shown in the header on large screens. */
export const primaryNav: NavItem[] = [
  { key: "students", href: "/students" },
  { key: "companies", href: "/companies" },
  { key: "universities", href: "/universities" },
  { key: "experiences", href: "/experiences" },
  { key: "committees", href: "/committees" },
  { key: "getInvolved", href: "/get-involved" },
];

/** Footer columns; the mobile menu shows all of them. */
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
