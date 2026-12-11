import type {
  BroadcastRecipientStatus,
  BroadcastStatus,
} from "@iaeste/validators/broadcast";
import type { LeadInterest, StudyYear } from "@iaeste/validators/lead";
import type { LeadStatus } from "@iaeste/validators/lead-admin";
import type { Locale } from "@iaeste/validators/locale";

/** Spanish labels for the values the API stores as codes. */

export const leadStatusLabels: Record<LeadStatus, string> = {
  pending: "Pendiente de confirmar",
  confirmed: "Confirmado",
  unsubscribed: "Dado de baja",
  not_subscribed: "Sin newsletter",
};

export const interestLabels: Record<LeadInterest, string> = {
  go_abroad: "Hacer prácticas fuera",
  join_committee: "Unirse a un comité",
  company: "Empresa",
  university: "Universidad",
  contact: "Otra consulta",
};

export const studyYearLabels: Record<StudyYear, string> = {
  "1": "1.º",
  "2": "2.º",
  "3": "3.º",
  "4": "4.º",
  "5": "5.º",
  "6": "6.º",
  master: "Máster",
  phd: "Doctorado",
  graduated: "Titulado",
};

export const localeLabels: Record<Locale, string> = {
  es: "Español",
  en: "Inglés",
  ca: "Catalán",
};

export const broadcastStatusLabels: Record<BroadcastStatus, string> = {
  draft: "Borrador",
  sending: "Enviando",
  sent: "Enviado",
  failed: "Con errores",
};

export const recipientStatusLabels: Record<BroadcastRecipientStatus, string> = {
  queued: "En cola",
  sent: "Enviado",
  failed: "Error",
  skipped: "Omitido (se dio de baja)",
};

type PillStyle = "light-gray" | "success" | "warning" | "error" | "light";

export const leadStatusPill: Record<LeadStatus, PillStyle> = {
  pending: "warning",
  confirmed: "success",
  unsubscribed: "light-gray",
  not_subscribed: "light",
};

export const broadcastStatusPill: Record<BroadcastStatus, PillStyle> = {
  draft: "light-gray",
  sending: "warning",
  sent: "success",
  failed: "error",
};

export const recipientStatusPill: Record<BroadcastRecipientStatus, PillStyle> =
  {
    queued: "light-gray",
    sent: "success",
    failed: "error",
    skipped: "light",
  };

const dateTime = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Madrid",
});

const dateOnly = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeZone: "Europe/Madrid",
});

/** "24 sept 2026, 18:05" in Spanish time, or "—" when there is no date. */
export function formatDateTime(iso: string | null | undefined): string {
  return iso ? dateTime.format(new Date(iso)) : "—";
}

export function formatDate(iso: string | null | undefined): string {
  return iso ? dateOnly.format(new Date(iso)) : "—";
}

const month = new Intl.DateTimeFormat("es-ES", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "diciembre de 2026" from "2026-12". */
export const formatMonth = (value: string): string =>
  month.format(new Date(`${value}-01T00:00:00Z`));

const number = new Intl.NumberFormat("es-ES");

export const formatNumber = (value: number): string => number.format(value);

/** "1 persona", "12 personas". */
export function people(count: number): string {
  return `${formatNumber(count)} ${count === 1 ? "persona" : "personas"}`;
}

/** "1 persona confirmada", "12 personas confirmadas". */
export function confirmedPeople(count: number): string {
  return `${people(count)} ${count === 1 ? "confirmada" : "confirmadas"}`;
}
