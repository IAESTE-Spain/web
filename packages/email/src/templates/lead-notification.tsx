/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Column, Heading, Row, Section, Text } from "@react-email/components";

import type { LeadInterest, StudyYear } from "@iaeste/validators/lead";
import type { Locale } from "@iaeste/validators/locale";

import { EmailLayout } from "../components/layout";
import { colors, heading, smallText, text } from "../theme";

export interface LeadNotificationProps {
  lead: {
    name: string;
    email: string;
    city: string;
    cityOther?: string | null;
    university: string;
    degree: string;
    studyYear: StudyYear;
    interest: LeadInterest;
    locale: Locale;
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
  };
  /** The address had already filled in the form before. */
  returning: boolean;
  siteUrl: string;
}

const interestLabels: Record<LeadInterest, string> = {
  go_abroad: "Hacer prácticas en el extranjero",
  join_committee: "Unirse a un comité o crear uno",
  company: "Empresa interesada en acoger estudiantes",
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
  const city = lead.cityOther ?? lead.city;
  return `${returning ? "Contacto actualizado" : "Nuevo contacto"}: ${lead.name} (${city})`;
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <Row style={{ borderBottom: `1px solid ${colors.line}` }}>
      <Column style={{ width: "38%", padding: "8px 12px 8px 0" }}>
        <Text style={{ ...smallText, margin: 0 }}>{label}</Text>
      </Column>
      <Column style={{ padding: "8px 0" }}>
        <Text style={{ ...text, fontSize: "15px", margin: 0 }}>{value}</Text>
      </Column>
    </Row>
  );
}

/**
 * Tells the IAESTE Spain inbox about a lead form submission. Internal, so it
 * is always in Spanish. The lead has not confirmed their address yet.
 */
export function LeadNotificationEmail({
  lead,
  returning,
  siteUrl,
}: LeadNotificationProps) {
  const city =
    lead.cityOther != null ? `${lead.cityOther} (sin comité)` : lead.city;
  const utm = [lead.utmSource, lead.utmMedium, lead.utmCampaign]
    .filter(Boolean)
    .join(" / ");

  return (
    <EmailLayout
      locale="es"
      preview={`${lead.name}, ${lead.university}`}
      siteUrl={siteUrl}
    >
      <Heading as="h1" style={heading}>
        {returning ? "Contacto actualizado" : "Nuevo contacto"}
      </Heading>
      <Text style={text}>
        {returning
          ? "Alguien que ya estaba en la lista ha vuelto a rellenar el formulario. Estos son sus datos actuales."
          : "Alguien ha rellenado el formulario de la web. Recibirá un correo para confirmar su dirección."}
      </Text>
      <Section>
        <Field label="Nombre" value={lead.name} />
        <Field label="Correo" value={lead.email} />
        <Field label="Ciudad" value={city} />
        <Field label="Universidad" value={lead.university} />
        <Field label="Estudios" value={lead.degree} />
        <Field label="Curso" value={studyYearLabels[lead.studyYear]} />
        <Field label="Interés" value={interestLabels[lead.interest]} />
        <Field label="Idioma" value={localeLabels[lead.locale]} />
        {utm ? <Field label="Campaña" value={utm} /> : null}
      </Section>
    </EmailLayout>
  );
}
