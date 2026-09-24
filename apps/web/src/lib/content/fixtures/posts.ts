import type { Locale, Post } from "../types";
import type { LocalizedDoc } from "./helpers";
import { h2, localizeDoc, p, rich, ul } from "./helpers";

/**
 * Development fixtures: explainers built from the programme rules published
 * in the previous iaeste.es FAQ. No news items are invented here.
 */
const fixtures: LocalizedDoc<Omit<Post, "slug">>[] = [
  {
    id: "post-exchange",
    slugs: {
      es: "como-funciona-el-intercambio",
      en: "how-the-exchange-works",
    },
    publishedAt: "2026-09-01",
    updatedAt: "2026-09-24",
    tags: { es: ["Estudiantes", "Programa"], en: ["Students", "Programme"] },
    cover: {
      es: {
        url: "/images/placeholder-card-1.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 1200,
        height: 750,
      },
      en: {
        url: "/images/placeholder-card-1.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 1200,
        height: 750,
      },
    },
    title: {
      es: "Cómo funciona el intercambio de prácticas de IAESTE",
      en: "How the IAESTE internship exchange works",
    },
    excerpt: {
      es: "Cada práctica que un comité consigue en su ciudad para un estudiante extranjero se intercambia por una plaza en el extranjero para un estudiante de aquí.",
      en: "Every placement a committee finds in its city for a foreign student is exchanged for a place abroad for a local student.",
    },
    body: {
      es: rich(
        p(
          "IAESTE no es una bolsa de empleo. El programa se basa en la reciprocidad: los comités locales consiguen prácticas en empresas de su ciudad para estudiantes que vienen de otros países, y esas plazas se intercambian por prácticas en el extranjero para estudiantes de su universidad.",
        ),
        h2("Por qué importa tu comité"),
        p(
          "Cuantas más empresas se consiguen en una ciudad, más estudiantes de esa ciudad pueden irse de prácticas. Cada comité local fija sus propios criterios para decidir en qué orden acceden sus socios a las plazas, según el trabajo que han hecho para la asociación.",
        ),
        h2("Lo básico"),
        ul(
          ["Duración:", "desde 6 semanas hasta un año."],
          [
            "Remuneración:",
            "todas las prácticas son remuneradas para cubrir, como mínimo, alojamiento, manutención y transporte.",
          ],
          [
            "Llegada:",
            "normalmente, miembros de IAESTE del país de destino te recogen y te ayudan con el alojamiento si lo pides.",
          ],
        ),
        p(
          "Si te interesa, el primer paso es hablar con tu comité local. Si en tu universidad no hay, puedes ayudar a fundarlo.",
        ),
      ),
      en: rich(
        p(
          "IAESTE is not a job board. The programme is reciprocal: local committees find internships in companies in their city for students coming from abroad, and those placements are exchanged for internships abroad for students from their own university.",
        ),
        h2("Why your committee matters"),
        p(
          "The more companies a city secures, the more of its students can go abroad. Each local committee sets its own criteria for the order in which members access places, based on the work they have done for the association.",
        ),
        h2("The basics"),
        ul(
          ["Length:", "from 6 weeks to a year."],
          [
            "Pay:",
            "every internship is paid, enough to cover at least accommodation, food and transport.",
          ],
          [
            "Arrival:",
            "IAESTE members in the host country usually meet you and can help with housing if you ask.",
          ],
        ),
        p(
          "If you are interested, start by talking to your local committee. If your university does not have one, you can help start it.",
        ),
      ),
    },
  },
  {
    id: "post-committee",
    slugs: {
      es: "que-es-un-comite-local",
      en: "what-is-a-local-committee",
    },
    publishedAt: "2026-08-15",
    updatedAt: "2026-09-24",
    tags: { es: ["Comités"], en: ["Committees"] },
    cover: {
      es: {
        url: "/images/placeholder-card-2.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 1200,
        height: 750,
      },
      en: {
        url: "/images/placeholder-card-2.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 1200,
        height: 750,
      },
    },
    title: {
      es: "Qué es un comité local y qué hace",
      en: "What a local committee is and what it does",
    },
    excerpt: {
      es: "Los comités locales son grupos de estudiantes voluntarios en cada universidad. Consiguen prácticas, reciben a quien llega y organizan la vida de IAESTE en su ciudad.",
      en: "Local committees are groups of student volunteers at each university. They find placements, welcome incoming interns and run IAESTE life in their city.",
    },
    body: {
      es: rich(
        p(
          "IAESTE España funciona gracias a cientos de estudiantes voluntarios organizados en comités locales. Su trabajo es la base del programa y, a la vez, una forma de aprender fuera del aula.",
        ),
        ul(
          "Buscar empresas que ofrezcan prácticas a estudiantes internacionales.",
          "Recibir y acompañar a quienes vienen a hacer prácticas a su ciudad.",
          "Organizar eventos, marketing y la relación con la universidad.",
        ),
        p(
          "Cada año hay encuentros nacionales e internacionales donde los miembros trabajan juntos para mejorar la asociación.",
        ),
      ),
      en: rich(
        p(
          "IAESTE Spain runs on hundreds of student volunteers organised in local committees. Their work is the base of the programme and a way to learn outside the classroom.",
        ),
        ul(
          "Finding companies that offer internships to international students.",
          "Welcoming and supporting interns who come to their city.",
          "Running events, marketing and the relationship with the university.",
        ),
        p(
          "Every year there are national and international meetings where members work together to improve the association.",
        ),
      ),
    },
  },
];

export function postsFor(locale: Locale): Post[] {
  return fixtures.map((fixture) => {
    const doc = localizeDoc(fixture, locale);
    return { ...doc, slug: doc.slugs[locale] };
  });
}
