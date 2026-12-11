/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Column, Heading, Row, Section, Text } from "@react-email/components";

import type { LeadInterest, StudyYear } from "@iaeste/validators/lead";
import type { LeadStatus } from "@iaeste/validators/lead-admin";
import type { Locale } from "@iaeste/validators/locale";

import { EmailLayout } from "../components/layout";
import { colors, heading, smallText, text } from "../theme";

export interface LeadNotificationProps {
  lead: {
    name: string;
    email: string;
    university: string | null;
    organisation?: string | null;
    /** Slug of the committee the lead was routed to, if any. */
    committee: string | null;
    degree: string | null;
    studyYear: StudyYear | null;
    phone?: string | null;
    message?: string | null;
    interest: LeadInterest;
    locale: Locale;
    status: LeadStatus;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
  };
  /**
   * The address had already filled in a form before. A returning lead that is
   * `confirmed` or `not_subscribed` is what was submitted: the stored contact
   * was left as it was.
   */
  returning: boolean;
  siteUrl: string;
}

const interestLabels: Record<LeadInterest, string> = {
  go_abroad: "Hacer prácticas en el extranjero",
  join_committee: "Unirse a un comité o crear uno",
  company: "Empresa interesada en acoger estudiantes",
  university: "Universidad interesada en IAESTE",
  contact: "Otra consulta",
};

const newsletterLabels: Record<LeadStatus, string> = {
  pending: "Pendiente de confirmar su correo",
  confirmed: "Suscrito",
  unsubscribed: "Se dio de baja",
  not_subscribed: "No la ha pedido",
};

const localeLabels: Record<Locale, string> = {
  es: "Español",
  en: "Inglés",
  ca: "Catalán",
};

const studyYearLabels: Record<StudyYear, string> = {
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

export function leadNotificationSubject({
  lead,
  returning,
}: Pick<LeadNotificationProps, "lead" | "returning">): string {
  const from = lead.university ?? lead.organisation;
  return `${returning ? "Contacto actualizado" : "Nuevo contacto"}: ${lead.name}${from ? ` (${from})` : ""}`;
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <Row style={{ borderBottom: `1px solid ${colors.line}` }}>
      <Column style={{ width: "38%", padding: "8px 12px 8px 0" }}>
        <Text style={{ ...smallText, margin: 0 }}>{label}</Text>
      </Column>
      <Column style={{ padding: "8px 0" }}>
        <Text
          style={{
            ...text,
            fontSize: "15px",
            margin: 0,
            whiteSpace: "pre-line",
          }}
        >
          {value}
        </Text>
      </Column>
    </Row>
  );
}

/**
 * Tells the inbox of the lead's committee, or the national one, about a lead
 * form submission. Internal, so it is always in Spanish.
 */
export function LeadNotificationEmail({
  lead,
  returning,
  siteUrl,
}: LeadNotificationProps) {
  const from = lead.university ?? lead.organisation;
  const isStudent = lead.university !== null;
  const utm = [lead.utmSource, lead.utmMedium, lead.utmCampaign]
    .filter(Boolean)
    .join(" / ");

  return (
    <EmailLayout
      locale="es"
      preview={from ? `${lead.name}, ${from}` : lead.name}
      siteUrl={siteUrl}
    >
      <Heading as="h1" style={heading}>
        {returning ? "Contacto actualizado" : "Nuevo contacto"}
      </Heading>
      <Text style={text}>
        {returning && lead.status === "confirmed"
          ? "Alguien que ya está suscrito ha vuelto a rellenar el formulario con estos datos. El contacto guardado no ha cambiado."
          : returning && lead.status === "not_subscribed"
            ? "Alguien ha vuelto a rellenar el formulario con una dirección que ya estaba en la lista. El contacto guardado no ha cambiado."
            : returning
              ? "Alguien que ya estaba en la lista ha vuelto a rellenar el formulario. Estos son sus datos actuales."
              : "Alguien ha rellenado el formulario de la web."}{" "}
        Para escribirle, responde a este correo.
      </Text>
      <Section>
        <Field label="Nombre" value={lead.name} />
        <Field label="Correo" value={lead.email} />
        {lead.phone ? <Field label="WhatsApp" value={lead.phone} /> : null}
        {lead.organisation ? (
          <Field label="Organización" value={lead.organisation} />
        ) : null}
        {isStudent ? (
          <>
            <Field label="Universidad" value={lead.university ?? ""} />
            <Field label="Comité" value={lead.committee ?? "Sin comité"} />
          </>
        ) : null}
        {lead.degree ? <Field label="Estudios" value={lead.degree} /> : null}
        {lead.studyYear ? (
          <Field label="Curso" value={studyYearLabels[lead.studyYear]} />
        ) : null}
        {lead.message ? <Field label="Mensaje" value={lead.message} /> : null}
        <Field label="Interés" value={interestLabels[lead.interest]} />
        <Field label="Idioma" value={localeLabels[lead.locale]} />
        <Field label="Newsletter" value={newsletterLabels[lead.status]} />
        {utm ? <Field label="Campaña" value={utm} /> : null}
      </Section>
    </EmailLayout>
  );
}
