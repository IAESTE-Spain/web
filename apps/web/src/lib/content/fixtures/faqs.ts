import type { FaqItem, Locale } from "../types";
import type { LocalizedDoc } from "./helpers";
import { localizeDoc, p, rich } from "./helpers";

/**
 * Development fixtures, adapted from the previous iaeste.es FAQ. Figures that
 * change from year to year (fees, minimum pay) are left for the CMS, where
 * they can carry a date.
 */
const fixtures: LocalizedDoc<FaqItem>[] = [
  {
    id: "faq-length",
    category: "students",
    question: {
      es: "¿Cuánto duran las prácticas?",
      en: "How long do internships last?",
    },
    answer: {
      es: rich(p("Depende de la plaza: desde 6 semanas hasta un año.")),
      en: rich(p("It depends on the placement: from 6 weeks to a year.")),
    },
  },
  {
    id: "faq-pay",
    category: "students",
    question: {
      es: "¿Las prácticas están pagadas?",
      en: "Are internships paid?",
    },
    answer: {
      es: rich(
        p(
          "Sí, todas. La remuneración depende del nivel de vida del país y está pensada para cubrir, como mínimo, alojamiento, manutención y transporte.",
        ),
      ),
      en: rich(
        p(
          "Yes, all of them. Pay depends on the cost of living in the host country and is meant to cover at least accommodation, food and transport.",
        ),
      ),
    },
  },
  {
    id: "faq-countries",
    category: "students",
    question: {
      es: "¿A qué países puedo ir?",
      en: "Which countries can I go to?",
    },
    answer: {
      es: rich(
        p(
          "IAESTE no se limita a Europa. Destinos frecuentes son Alemania, Suiza o Polonia, pero también hay prácticas en India, Brasil, Tailandia y muchos otros países. Consulta la ",
          {
            text: "lista de países de IAESTE",
            href: "https://iaeste.org/countries",
          },
          ".",
        ),
      ),
      en: rich(
        p(
          "IAESTE is not limited to Europe. Frequent destinations include Germany, Switzerland and Poland, and there are placements in India, Brazil, Thailand and many more. See the ",
          { text: "IAESTE country list", href: "https://iaeste.org/countries" },
          ".",
        ),
      ),
    },
  },
  {
    id: "faq-how",
    category: "students",
    question: {
      es: "¿Qué tengo que hacer para conseguir una práctica?",
      en: "What do I need to do to get an internship?",
    },
    answer: {
      es: rich(
        p(
          "El programa se basa en el intercambio: tu comité local consigue prácticas en tu ciudad para estudiantes extranjeros, y esas plazas se intercambian por prácticas en el extranjero. Cuantas más empresas se consiguen en tu ciudad, más estudiantes pueden irse. Cada comité fija sus criterios de selección; pregúntale al tuyo.",
        ),
      ),
      en: rich(
        p(
          "The programme is an exchange: your local committee finds internships in your city for foreign students, and those places are exchanged for internships abroad. The more companies your city secures, the more students can go. Each committee sets its own selection criteria, so ask yours.",
        ),
      ),
    },
  },
  {
    id: "faq-arrival",
    category: "students",
    question: {
      es: "¿Estaré solo al llegar?",
      en: "Will I be on my own when I arrive?",
    },
    answer: {
      es: rich(
        p(
          "No. Normalmente, miembros de IAESTE del país de destino te recogen al llegar y, si lo pides, te ayudan a encontrar alojamiento y te acompañan al lugar de trabajo.",
        ),
      ),
      en: rich(
        p(
          "No. IAESTE members in the host country usually meet you on arrival and, if you ask, help you find housing and take you to your workplace.",
        ),
      ),
    },
  },
  {
    id: "faq-company-cost",
    category: "companies",
    question: {
      es: "¿Participar tiene algún coste para la empresa?",
      en: "Does taking part cost the company anything?",
    },
    answer: {
      es: rich(
        p(
          "IAESTE actúa como intermediario y la gestión no tiene coste. La empresa paga al estudiante una remuneración que cubra su estancia y se hace cargo de la seguridad social y el IRPF.",
        ),
      ),
      en: rich(
        p(
          "IAESTE acts as an intermediary and there is no management fee. The company pays the student enough to cover their stay, plus social security and income tax withholding.",
        ),
      ),
    },
  },
  {
    id: "faq-company-selection",
    category: "companies",
    question: {
      es: "¿Podemos elegir al estudiante?",
      en: "Can we choose the student?",
    },
    answer: {
      es: rich(
        p(
          "Defines el perfil: campo y nivel de estudios, idiomas, requisitos técnicos y duración. IAESTE hace la preselección y te presenta a la persona que mejor encaja.",
        ),
      ),
      en: rich(
        p(
          "You define the profile: field and level of study, languages, technical requirements and length. IAESTE shortlists and presents the best match.",
        ),
      ),
    },
  },
  {
    id: "faq-company-length",
    category: "companies",
    question: {
      es: "¿Cuánto dura una práctica en nuestra empresa?",
      en: "How long would an internship at our company last?",
    },
    answer: {
      es: rich(
        p(
          "La decide la empresa, normalmente entre tres y 18 meses. Hay más estudiantes disponibles en verano y a principios de año.",
        ),
      ),
      en: rich(
        p(
          "The company decides, usually between three and 18 months. More students are available in summer and at the start of the year.",
        ),
      ),
    },
  },
  {
    id: "faq-university-member",
    category: "universities",
    question: {
      es: "¿Cómo se convierte una universidad en centro miembro?",
      en: "How does a university become a member centre?",
    },
    answer: {
      es: rich(
        p(
          "Se solicita al Secretariado Nacional. Hace falta completar un registro básico, pagar una cuota anual de centro y designar a un profesor responsable y a un delegado de centro, el estudiante que coordina la actividad.",
        ),
      ),
      en: rich(
        p(
          "Apply to the National Secretariat. The centre completes a basic registration, pays an annual fee and names a responsible professor and a student delegate who coordinates activity.",
        ),
      ),
    },
  },
  {
    id: "faq-university-insurance",
    category: "universities",
    question: {
      es: "¿Los estudiantes van asegurados?",
      en: "Are students insured?",
    },
    answer: {
      es: rich(
        p(
          "Sí. Todo estudiante que hace una práctica con IAESTE tiene que contratar un seguro para su estancia.",
        ),
      ),
      en: rich(
        p(
          "Yes. Every student on an IAESTE internship must take out insurance for their stay.",
        ),
      ),
    },
  },
];

export function faqsFor(locale: Locale): FaqItem[] {
  return fixtures.map((fixture) => localizeDoc(fixture, locale));
}
