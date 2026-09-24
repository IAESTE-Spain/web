import { Link, Pill } from "@payloadcms/ui";

import type { LeadRecord } from "@iaeste/validators/lead-admin";

import {
  formatDateTime,
  interestLabels,
  leadStatusLabels,
  leadStatusPill,
  studyYearLabels,
} from "../labels";
import { paths } from "../paths";

/** The city people see: the free-text one when they chose "other". */
export function leadCity(lead: LeadRecord): string {
  return lead.city === "other" && lead.cityOther ? lead.cityOther : lead.city;
}

/** The leads table, in Payload's list-view markup. */
export function LeadsTable({ leads }: { leads: LeadRecord[] }) {
  return (
    <div className="iaeste-table table">
      <table cellPadding={0} cellSpacing={0}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Estado</th>
            <th>Interés</th>
            <th>Ciudad</th>
            <th>Universidad</th>
            <th>Titulación</th>
            <th>Curso</th>
            <th>Alta</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>
                <Link href={paths.lead(lead.id)} prefetch={false}>
                  {lead.name}
                </Link>
              </td>
              <td>{lead.email}</td>
              <td>
                <Pill pillStyle={leadStatusPill[lead.status]} size="small">
                  {leadStatusLabels[lead.status]}
                </Pill>
              </td>
              <td>{interestLabels[lead.interest]}</td>
              <td>{leadCity(lead)}</td>
              <td>{lead.university}</td>
              <td>{lead.degree}</td>
              <td>{studyYearLabels[lead.studyYear]}</td>
              <td className="iaeste-table__nowrap">
                {formatDateTime(lead.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
