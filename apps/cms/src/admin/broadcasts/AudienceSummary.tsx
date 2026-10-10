import type { BroadcastFilters } from "@iaeste/validators/broadcast";
import { NO_COMMITTEE } from "@iaeste/validators/lead-admin";

import { interestLabels, localeLabels, studyYearLabels } from "../labels";

/** One line per filter a broadcast was sent with, in words. */
export function describeAudience(filters: BroadcastFilters): string[] {
  const parts: string[] = [];
  if (filters.interest?.length) {
    parts.push(
      `Interés: ${filters.interest.map((i) => interestLabels[i]).join(", ")}`,
    );
  }
  if (filters.committee?.length) {
    const names = filters.committee.map((slug) =>
      slug === NO_COMMITTEE ? "sin comité" : slug,
    );
    parts.push(`Comité: ${names.join(", ")}`);
  }
  if (filters.university) parts.push(`Universidad: ${filters.university}`);
  if (filters.degree) parts.push(`Titulación: ${filters.degree}`);
  if (filters.studyYear?.length) {
    parts.push(
      `Curso: ${filters.studyYear.map((y) => studyYearLabels[y]).join(", ")}`,
    );
  }
  if (filters.locale?.length) {
    parts.push(
      `Idioma: ${filters.locale.map((l) => localeLabels[l]).join(", ")}`,
    );
  }
  if (filters.q) parts.push(`Búsqueda: ${filters.q}`);
  if (filters.createdFrom) parts.push(`Alta desde ${filters.createdFrom}`);
  if (filters.createdTo) parts.push(`Alta hasta ${filters.createdTo}`);
  return parts;
}

export function AudienceSummary({ filters }: { filters: BroadcastFilters }) {
  const parts = describeAudience(filters);
  return (
    <p className="iaeste-view__meta">
      Público: contactos confirmados
      {parts.length ? ` · ${parts.join(" · ")}` : ", sin más filtros"}
    </p>
  );
}
