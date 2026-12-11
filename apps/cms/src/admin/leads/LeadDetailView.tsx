import type { AdminViewServerProps, Payload } from "payload";
import type { ReactNode } from "react";
import { Pill } from "@payloadcms/ui";

import type { LeadRecord } from "@iaeste/validators/lead-admin";

import type { User } from "../../payload-types";
import { getAdminApi } from "../api/server";
import { canDeleteLeads } from "../auth";
import { AdminPage } from "../components/AdminPage";
import { Notice } from "../components/Notice";
import {
  formatDate,
  formatDateTime,
  interestLabels,
  leadStatusLabels,
  leadStatusPill,
  localeLabels,
  studyYearLabels,
} from "../labels";
import { paths } from "../paths";
import {
  committeeLabel,
  committeeOptions,
  committeeSlugs,
  leadsCommittee,
} from "./committees";
import { DeleteLeadButton } from "./DeleteLeadButton";
import { JoinedButton } from "./JoinedButton";
import { getLead } from "./service";

function leadId(view: AdminViewServerProps): string {
  const segments = view.params?.segments;
  const list = Array.isArray(segments) ? segments : [];
  return list[1] ?? "";
}

/**
 * `/admin/leads/:id`: everything stored about one person. A committee
 * editor can only open their committee's leads, and cannot erase them.
 */
export function LeadDetailView(props: AdminViewServerProps) {
  const id = leadId(props);
  return (
    <AdminPage
      view={props}
      permission="leads"
      nav={[{ label: "Contactos", url: paths.leads }, { label: "Contacto" }]}
      path={paths.lead(id)}
    >
      {(user) => (
        <LeadDetail
          id={id}
          user={user}
          payload={props.initPageResult.req.payload}
        />
      )}
    </AdminPage>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="iaeste-details__row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

const orDash = (value: string | null) => value ?? "—";

async function LeadDetail({
  id,
  user,
  payload,
}: {
  id: string;
  user: User;
  payload: Payload;
}) {
  const committee = await leadsCommittee(user, committeeSlugs(payload));
  const [result, committees] = await Promise.all([
    getLead(getAdminApi(), id, committee),
    committeeOptions(payload),
  ]);
  if (!result.ok) {
    return (
      <Notice
        type="error"
        title={
          result.error.code === "not_found"
            ? "Este contacto no existe"
            : "No se ha podido cargar el contacto"
        }
      >
        {result.error.code === "not_found"
          ? "Puede que se haya borrado. Vuelve a la lista de contactos."
          : result.error.message}
      </Notice>
    );
  }
  const lead: LeadRecord = result.data;

  return (
    <>
      <header className="iaeste-view__header">
        <h1 className="iaeste-view__title">{lead.name}</h1>
        <Pill pillStyle={leadStatusPill[lead.status]}>
          Newsletter: {leadStatusLabels[lead.status].toLowerCase()}
        </Pill>
      </header>

      <div className="iaeste-columns">
        <section className="iaeste-panel">
          <h2 className="iaeste-panel__title">Datos</h2>
          <dl className="iaeste-details">
            <Row label="Email">
              <a href={`mailto:${lead.email}`}>{lead.email}</a>
            </Row>
            <Row label="Interés">{interestLabels[lead.interest]}</Row>
            {lead.phone ? (
              <Row label="WhatsApp">
                <a href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`}>
                  {lead.phone}
                </a>
              </Row>
            ) : null}
            {lead.university ? (
              <>
                <Row label="Universidad">{lead.university}</Row>
                <Row label="Comité">
                  {committeeLabel(lead.committee, committees)}
                </Row>
                <Row label="Titulación">{orDash(lead.degree)}</Row>
              </>
            ) : (
              <Row label="Organización">{orDash(lead.organisation)}</Row>
            )}
            {lead.studyYear ? (
              <Row label="Curso">{studyYearLabels[lead.studyYear]}</Row>
            ) : null}
            {lead.message ? (
              <Row label="Mensaje">
                <span style={{ whiteSpace: "pre-line" }}>{lead.message}</span>
              </Row>
            ) : null}
            <Row label="Idioma">{localeLabels[lead.locale]}</Row>
            {lead.joinedAt ? (
              <Row label="Miembro desde">{formatDate(lead.joinedAt)}</Row>
            ) : null}
          </dl>
          {lead.university ? (
            <div style={{ marginTop: "var(--base)" }}>
              <JoinedButton id={lead.id} joined={lead.joinedAt !== null} />
            </div>
          ) : null}
        </section>

        <section className="iaeste-panel">
          <h2 className="iaeste-panel__title">Consentimiento y origen</h2>
          <dl className="iaeste-details">
            <Row label="Alta">{formatDateTime(lead.createdAt)}</Row>
            <Row label="Consentimiento">{formatDateTime(lead.consentAt)}</Row>
            <Row label="IP del consentimiento">{orDash(lead.consentIp)}</Row>
            <Row label="Confirmado">{formatDateTime(lead.confirmedAt)}</Row>
            <Row label="Baja">{formatDateTime(lead.unsubscribedAt)}</Row>
            <Row label="Última actualización">
              {formatDateTime(lead.updatedAt)}
            </Row>
            <Row label="utm_source">{orDash(lead.utmSource)}</Row>
            <Row label="utm_medium">{orDash(lead.utmMedium)}</Row>
            <Row label="utm_campaign">{orDash(lead.utmCampaign)}</Row>
          </dl>
        </section>
      </div>

      {committee === null ? (
        <section className="iaeste-panel iaeste-panel--danger">
          <h2 className="iaeste-panel__title">Supresión de datos</h2>
          <p className="iaeste-panel__intro">
            Si esta persona pide que borremos sus datos, bórralo aquí. Se
            elimina el contacto y su historial de envíos.
          </p>
          <DeleteLeadButton
            id={lead.id}
            email={lead.email}
            allowed={canDeleteLeads(user)}
          />
        </section>
      ) : null}
    </>
  );
}
