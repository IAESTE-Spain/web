/**
 * Pieces shared by the Spanish and English page copy: links to site pages
 * and the sourced figures. Figure values and dates are not localised in the
 * CMS, so both languages use the same ones.
 */

const IAESTE_COUNTRIES = "https://iaeste.org/countries";
const IAESTE_SPAIN = "https://iaeste.org/member-countries/spain";
const AS_OF = "2026-09-01T00:00:00.000Z";

export const interestForm = (label: string) => ({
  label,
  type: "internal" as const,
  page: "interest-form" as const,
});
export const committeesLink = (label: string) => ({
  label,
  type: "internal" as const,
  page: "committees" as const,
});
export const contactLink = (label: string) => ({
  label,
  type: "internal" as const,
  page: "contact" as const,
});

export const figures = {
  es: {
    world: [
      {
        value: "100+",
        label: "países con prácticas IAESTE",
        source: "IAESTE (mundial)",
        sourceUrl: IAESTE_COUNTRIES,
        asOf: AS_OF,
      },
      {
        value: "374\u00a0000+",
        label: "estudiantes de prácticas desde 1948",
        source: "IAESTE (mundial)",
        sourceUrl: IAESTE_COUNTRIES,
        asOf: AS_OF,
      },
      {
        value: "3000+",
        label: "organizaciones que acogen estudiantes",
        source: "IAESTE (mundial)",
        sourceUrl: IAESTE_COUNTRIES,
        asOf: AS_OF,
      },
    ],
    spain: [
      {
        value: "1951",
        label: "año en que España se unió a IAESTE",
        source: "IAESTE, ficha de España",
        sourceUrl: IAESTE_SPAIN,
        asOf: AS_OF,
      },
      {
        value: "300",
        label: "voluntarios en España",
        source: "IAESTE, ficha de España",
        sourceUrl: IAESTE_SPAIN,
        asOf: AS_OF,
      },
      {
        value: "8",
        label: "comités locales en España",
        source: "IAESTE, ficha de España",
        sourceUrl: IAESTE_SPAIN,
        asOf: AS_OF,
      },
    ],
  },
  en: {
    world: [
      {
        value: "100+",
        label: "countries with IAESTE internships",
        source: "IAESTE (worldwide)",
        sourceUrl: IAESTE_COUNTRIES,
        asOf: AS_OF,
      },
      {
        value: "374\u00a0000+",
        label: "students sent on internships since 1948",
        source: "IAESTE (worldwide)",
        sourceUrl: IAESTE_COUNTRIES,
        asOf: AS_OF,
      },
      {
        value: "3000+",
        label: "organisations that host interns",
        source: "IAESTE (worldwide)",
        sourceUrl: IAESTE_COUNTRIES,
        asOf: AS_OF,
      },
    ],
    spain: [
      {
        value: "1951",
        label: "year Spain joined IAESTE",
        source: "IAESTE, Spain country page",
        sourceUrl: IAESTE_SPAIN,
        asOf: AS_OF,
      },
      {
        value: "300",
        label: "volunteers in Spain",
        source: "IAESTE, Spain country page",
        sourceUrl: IAESTE_SPAIN,
        asOf: AS_OF,
      },
      {
        value: "8",
        label: "local committees in Spain",
        source: "IAESTE, Spain country page",
        sourceUrl: IAESTE_SPAIN,
        asOf: AS_OF,
      },
    ],
  },
};
