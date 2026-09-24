import { Link, Pill } from "@payloadcms/ui";

import type { BroadcastRecord } from "@iaeste/validators/broadcast";

import {
  broadcastStatusLabels,
  broadcastStatusPill,
  formatDateTime,
  formatNumber,
} from "../labels";
import { paths } from "../paths";

const count = (broadcast: BroadcastRecord, value: number) =>
  broadcast.status === "draft" ? "—" : formatNumber(value);

export function BroadcastsTable({ items }: { items: BroadcastRecord[] }) {
  return (
    <div className="iaeste-table table">
      <table cellPadding={0} cellSpacing={0}>
        <thead>
          <tr>
            <th>Asunto</th>
            <th>Estado</th>
            <th className="iaeste-table__number">Destinatarios</th>
            <th className="iaeste-table__number">Enviados</th>
            <th className="iaeste-table__number">Errores</th>
            <th>Creado</th>
            <th>Enviado</th>
          </tr>
        </thead>
        <tbody>
          {items.map((broadcast) => (
            <tr key={broadcast.id}>
              <td>
                <Link href={paths.broadcast(broadcast.id)} prefetch={false}>
                  {broadcast.subject}
                </Link>
              </td>
              <td>
                <Pill
                  pillStyle={broadcastStatusPill[broadcast.status]}
                  size="small"
                >
                  {broadcastStatusLabels[broadcast.status]}
                </Pill>
              </td>
              <td className="iaeste-table__number">
                {count(broadcast, broadcast.stats.recipients)}
              </td>
              <td className="iaeste-table__number">
                {count(broadcast, broadcast.stats.sent)}
              </td>
              <td className="iaeste-table__number">
                {count(broadcast, broadcast.stats.failed)}
              </td>
              <td className="iaeste-table__nowrap">
                {formatDateTime(broadcast.createdAt)}
              </td>
              <td className="iaeste-table__nowrap">
                {formatDateTime(broadcast.sentAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
