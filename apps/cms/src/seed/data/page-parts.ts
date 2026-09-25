/**
 * Pieces shared by the Spanish and English page copy: links to site pages
 * and the figures each page shows. Figure values are not localised in the
 * CMS, so both languages use the same ones and only the label changes.
 */

export const interestForm = (label: string) => ({
  label,
  type: "internal" as const,
  page: "interest-form" as const,
});
export const committeesLink = (label: string) => ({
  label,
  type: "internal" as const,
  page: "committees" as const,
});
export const contactLink = (label: string) => ({
  label,
  type: "internal" as const,
  page: "contact" as const,
});

const STUDENTS_SINCE_1948 = "374 000+";

export const figures = {
  es: {
    home: [
      { value: "100+", label: "países con prácticas IAESTE" },
      {
        value: STUDENTS_SINCE_1948,
        label: "estudiantes de prácticas desde 1948",
      },
      { value: "8", label: "comités locales en España" },
      { value: "60", label: "estudiantes salen de España cada año" },
    ],
    about: [
      { value: "1948", label: "nace IAESTE en Londres" },
      { value: "1951", label: "España entra en la red" },
      { value: "300", label: "voluntarios en España" },
      { value: "3000+", label: "organizaciones acogen estudiantes" },
    ],
    students: [
      { value: "100+", label: "países a los que puedes ir" },
      { value: "4–52", label: "semanas de duración" },
      {
        value: STUDENTS_SINCE_1948,
        label: "estudiantes de prácticas desde 1948",
      },
      { value: "60", label: "estudiantes salen de España cada año" },
    ],
    companies: [
      { value: "3000+", label: "organizaciones acogen estudiantes IAESTE" },
      { value: "160+", label: "nacionalidades entre los estudiantes" },
      { value: "1000+", label: "universidades en la red" },
      { value: "100+", label: "países de origen" },
    ],
    universities: [
      { value: "1000+", label: "universidades en la red" },
      { value: "100+", label: "países con prácticas IAESTE" },
      { value: "1951", label: "España es miembro desde" },
      { value: "2500+", label: "voluntarios en todo el mundo" },
    ],
  },
  en: {
    home: [
      { value: "100+", label: "countries with IAESTE internships" },
      {
        value: STUDENTS_SINCE_1948,
        label: "students sent on internships since 1948",
      },
      { value: "8", label: "local committees in Spain" },
      { value: "60", label: "students leave Spain every year" },
    ],
    about: [
      { value: "1948", label: "IAESTE is founded in London" },
      { value: "1951", label: "Spain joins the network" },
      { value: "300", label: "volunteers in Spain" },
      { value: "3000+", label: "organisations host interns" },
    ],
    students: [
      { value: "100+", label: "countries you can go to" },
      { value: "4–52", label: "weeks long" },
      {
        value: STUDENTS_SINCE_1948,
        label: "students sent on internships since 1948",
      },
      { value: "60", label: "students leave Spain every year" },
    ],
    companies: [
      { value: "3000+", label: "organisations host IAESTE interns" },
      { value: "160+", label: "nationalities among the students" },
      { value: "1000+", label: "universities in the network" },
      { value: "100+", label: "countries of origin" },
    ],
    universities: [
      { value: "1000+", label: "universities in the network" },
      { value: "100+", label: "countries with IAESTE internships" },
      { value: "1951", label: "Spain a member since" },
      { value: "2500+", label: "volunteers worldwide" },
    ],
  },
};
