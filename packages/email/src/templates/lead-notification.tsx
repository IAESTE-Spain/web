/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Column, Row, Section, Text } from "@react-email/components";

import type { LeadInterest, StudyYear } from "@iaeste/validators/lead";
import type { LeadStatus } from "@iaeste/validators/lead-admin";
import type { Locale } from "@iaeste/validators/locale";

import { EmailLayout } from "../components/layout";
import { colors, radius, smallText, text } from "../theme";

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

function Field({
  label,
  value,
  first,
}: {
  label: string;
  value: string;
  first: boolean;
}) {
  return (
    <Row style={first ? {} : { borderTop: `1px solid ${colors.line}` }}>
      <Column
        className="stack stack-head"
        style={{
          width: "36%",
          padding: "10px 12px 10px 0",
          verticalAlign: "top",
        }}
      >
        <Text style={{ ...smallText, margin: 0 }}>{label}</Text>
      </Column>
      <Column
        className="stack stack-tail"
        style={{ padding: "10px 0", verticalAlign: "top" }}
      >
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
  const fields: (readonly [label: string, value: string | null | undefined])[] =
    [
      ["Nombre", lead.name],
      ["Correo", lead.email],
      ["WhatsApp", lead.phone],
      ["Organización", lead.organisation],
      ...(isStudent
        ? ([
            ["Universidad", lead.university],
            ["Comité", lead.committee ?? "Sin comité"],
          ] as const)
        : []),
      ["Estudios", lead.degree],
      ["Curso", lead.studyYear && studyYearLabels[lead.studyYear]],
      ["Mensaje", lead.message],
      ["Interés", interestLabels[lead.interest]],
      ["Idioma", localeLabels[lead.locale]],
      ["Newsletter", newsletterLabels[lead.status]],
      ["Campaña", utm],
    ];

  return (
    <EmailLayout
      locale="es"
      subject={leadNotificationSubject({ lead, returning })}
      preview={from ? `${lead.name}, ${from}` : lead.name}
      siteUrl={siteUrl}
      eyebrow={interestLabels[lead.interest]}
      title={returning ? "Contacto actualizado" : "Nuevo contacto"}
    >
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
      <Section
        style={{
          backgroundColor: colors.paper,
          border: `1px solid ${colors.line}`,
          borderRadius: radius,
          margin: "8px 0 20px",
          padding: "6px 20px",
        }}
      >
        {fields
          .filter((field): field is readonly [string, string] =>
            Boolean(field[1]),
          )
          .map(([label, value], index) => (
            <Field
              key={label}
              label={label}
              value={value}
              first={index === 0}
            />
          ))}
      </Section>
    </EmailLayout>
  );
}
