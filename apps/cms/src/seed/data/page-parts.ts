/**
 * Pieces shared by the Spanish, English and Catalan page copy: links to site
 * pages and the figures each page shows. Figure values are not localised in
 * the CMS, so every language uses the same ones and only the label changes.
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
  ca: {
    home: [
      { value: "100+", label: "països amb pràctiques d'IAESTE" },
      {
        value: STUDENTS_SINCE_1948,
        label: "estudiants en pràctiques des del 1948",
      },
      { value: "8", label: "comitès locals a Espanya" },
      { value: "60", label: "estudiants surten d'Espanya cada any" },
    ],
    about: [
      { value: "1948", label: "neix IAESTE a Londres" },
      { value: "1951", label: "Espanya entra a la xarxa" },
      { value: "300", label: "voluntaris a Espanya" },
      { value: "3000+", label: "organitzacions acullen estudiants" },
    ],
    students: [
      { value: "100+", label: "països on pots anar" },
      { value: "4–52", label: "setmanes de durada" },
      {
        value: STUDENTS_SINCE_1948,
        label: "estudiants en pràctiques des del 1948",
      },
      { value: "60", label: "estudiants surten d'Espanya cada any" },
    ],
    companies: [
      { value: "3000+", label: "organitzacions acullen estudiants d'IAESTE" },
      { value: "160+", label: "nacionalitats entre els estudiants" },
      { value: "1000+", label: "universitats a la xarxa" },
      { value: "100+", label: "països d'origen" },
    ],
    universities: [
      { value: "1000+", label: "universitats a la xarxa" },
      { value: "100+", label: "països amb pràctiques d'IAESTE" },
      { value: "1951", label: "Espanya és membre des del" },
      { value: "2500+", label: "voluntaris arreu del món" },
    ],
  },
};
