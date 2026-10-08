import type { CommitteeSite, Locale } from "../types";
import { committees } from "./committees";

/**
 * Committee sites, mirroring the CMS seed (`apps/cms/src/seed/data/
 * committee-sites.ts`).
 */
export function committeeSitesFor(locale: Locale): CommitteeSite[] {
  const lleida = committees.find((committee) => committee.slug === "lleida");
  if (!lleida) return [];
  const es = locale === "es";
  return [
    {
      id: "site-lleida",
      committee: {
        ...lleida,
        description: es
          ? "El comité local de IAESTE en la Universitat de Lleida."
          : "IAESTE's local committee at the Universitat de Lleida.",
        socials: [
          {
            network: "instagram",
            url: "https://www.instagram.com/iaeste.lleida/",
            handle: "@iaeste.lleida",
          },
        ],
      },
      home: {
        hero: {
          eyebrow: lleida.name,
          title: es
            ? "Prácticas técnicas en el extranjero desde Lleida"
            : "Technical internships abroad from Lleida",
        },
        facts: [],
        audiences: { items: [] },
        updatedAt: "2026-10-08",
      },
      about: {
        key: "about",
        title: es ? "Quiénes somos" : "About us",
        lead: "",
        sections: [],
        updatedAt: "2026-10-08",
      },
      join: {
        key: "get-involved",
        title: es ? "Únete al comité" : "Join the committee",
        lead: "",
        sections: [],
        updatedAt: "2026-10-08",
      },
      updatedAt: "2026-10-08",
    },
  ];
}
