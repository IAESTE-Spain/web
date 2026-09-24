import { Pill } from "@payloadcms/ui";

import type {
  BroadcastRecipientRecord,
  BroadcastRecord,
} from "@iaeste/validators/broadcast";

import type { Result } from "../api/result";
import { getAdminApi } from "../api/server";
import { Notice } from "../components/Notice";
import { Pager } from "../components/Pager";
import {
  broadcastStatusLabels,
  broadcastStatusPill,
  formatDateTime,
  formatNumber,
  recipientStatusLabels,
  recipientStatusPill,
} from "../labels";
import { AudienceSummary } from "./AudienceSummary";
import { ResumeSendButton } from "./ResumeSendButton";
import { listRecipients, RECIPIENTS_PAGE_SIZE } from "./service";
import { canResume } from "./status";

interface BroadcastReportProps {
  broadcast: BroadcastRecord;
  page: number;
}

/** A broadcast that has been sent, is sending, or stopped on an error. */
export async function BroadcastReport({
  broadcast,
  page,
}: BroadcastReportProps) {
  const recipients = await listRecipients(getAdminApi(), broadcast.id, page);
  const { stats } = broadcast;
  const resumable = canResume(broadcast);

  const figures = [
    { label: "Destinatarios", value: stats.recipients },
    { label: "Enviados", value: stats.sent },
    { label: "Errores", value: stats.failed },
    { label: "Omitidos", value: stats.skipped },
    { label: "En cola", value: stats.queued },
  ];

  return (
    <>
      <header className="iaeste-view__header">
        <h1 className="iaeste-view__title">{broadcast.subject}</h1>
        <Pill pillStyle={broadcastStatusPill[broadcast.status]}>
          {broadcastStatusLabels[broadcast.status]}
        </Pill>
      </header>

      {broadcast.status === "sending" && !resumable ? (
        <Notice type="info" title="Enviando">
          Se está mandando ahora mismo. Recarga la página en unos segundos para
          ver el resultado.
        </Notice>
      ) : null}
      {resumable ? (
        <Notice type="error" title="El envío no ha terminado">
          {broadcast.lastError
            ? `Se detuvo por este error: ${broadcast.lastError}. `
            : "Se interrumpió antes de terminar. "}
          Puedes reanudarlo: solo se manda a quien aún no lo ha recibido.
        </Notice>
      ) : null}
      {broadcast.status === "sent" && stats.failed > 0 ? (
        <Notice type="warning">
          {formatNumber(stats.failed)}{" "}
          {stats.failed === 1
            ? "mensaje no se pudo"
            : "mensajes no se pudieron"}{" "}
          entregar al proveedor de correo. Mira el motivo en el registro de
          abajo.
        </Notice>
      ) : null}

      <dl className="iaeste-stats">
        {figures.map((figure) => (
          <div key={figure.label} className="iaeste-stats__item">
            <dt>{figure.label}</dt>
            <dd>{formatNumber(figure.value)}</dd>
          </div>
        ))}
      </dl>

      <p className="iaeste-view__meta">
        Creado el {formatDateTime(broadcast.createdAt)} · Empezó el{" "}
        {formatDateTime(broadcast.sendStartedAt)} · Terminó el{" "}
        {formatDateTime(broadcast.sentAt)}
      </p>
      <AudienceSummary filters={broadcast.filters} />

      {resumable ? (
        <ResumeSendButton id={broadcast.id} recipients={stats.recipients} />
      ) : null}

      <section className="iaeste-panel" aria-labelledby="recipients-heading">
        <h2 id="recipients-heading" className="iaeste-panel__title">
          Registro de envío
        </h2>
        <RecipientsLog result={recipients} />
      </section>

      <section className="iaeste-panel">
        <h2 className="iaeste-panel__title">Mensaje</h2>
        <pre className="iaeste-body-source">{broadcast.body}</pre>
      </section>
    </>
  );
}

function RecipientsLog({
  result,
}: {
  result: Result<{
    items: BroadcastRecipientRecord[];
    total: number;
    page: number;
  }>;
}) {
  if (!result.ok) {
    return <Notice type="error">{result.error.message}</Notice>;
  }
  if (result.data.items.length === 0) {
    return <p className="iaeste-empty">Nadie en el registro todavía.</p>;
  }
  return (
    <>
      <div className="iaeste-table iaeste-table--compact table">
        <table cellPadding={0} cellSpacing={0}>
          <thead>
            <tr>
              <th>Email</th>
              <th>Estado</th>
              <th>Enviado</th>
              <th>Detalle</th>
            </tr>
          </thead>
          <tbody>
            {result.data.items.map((row) => (
              <tr key={row.id}>
                <td>{row.email}</td>
                <td>
                  <Pill
                    pillStyle={recipientStatusPill[row.status]}
                    size="small"
                  >
                    {recipientStatusLabels[row.status]}
                  </Pill>
                </td>
                <td className="iaeste-table__nowrap">
                  {formatDateTime(row.sentAt)}
                </td>
                <td className="iaeste-table__detail">
                  {row.error ?? row.providerMessageId ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager
        page={result.data.page}
        pageSize={RECIPIENTS_PAGE_SIZE}
        total={result.data.total}
      />
    </>
  );
}
