import { Link, Pill } from "@payloadcms/ui";

import type { LeadRecord } from "@iaeste/validators/lead-admin";

import type { CommitteeOption } from "./committees";
import {
  formatDateTime,
  interestLabels,
  leadStatusLabels,
  leadStatusPill,
} from "../labels";
import { paths } from "../paths";
import { committeeLabel } from "./committees";

/**
 * The leads table, in Payload's list-view markup. The committee column is
 * for national staff; a committee editor's leads are all their own.
 */
export function LeadsTable({
  leads,
  committees,
}: {
  leads: LeadRecord[];
  committees?: CommitteeOption[];
}) {
  return (
    <div className="iaeste-table table">
      <table cellPadding={0} cellSpacing={0}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Newsletter</th>
            <th>Interés</th>
            <th>Universidad u organización</th>
            {committees ? <th>Comité</th> : null}
            <th>Titulación</th>
            <th>WhatsApp</th>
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
              <td>{lead.university ?? lead.organisation ?? "—"}</td>
              {committees ? (
                <td>
                  {lead.university
                    ? committeeLabel(lead.committee, committees)
                    : "—"}
                </td>
              ) : null}
              <td>{lead.degree ?? "—"}</td>
              <td className="iaeste-table__nowrap">{lead.phone ?? "—"}</td>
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
