import type { EventItem, Locale } from "../types";
import type { LocalizedDoc } from "./helpers";
import { localizeDoc, p, rich } from "./helpers";

/**
 * Development fixtures. These are placeholders so the event templates have
 * something to render; they are labelled as examples and are not real events.
 */
const fixtures: LocalizedDoc<Omit<EventItem, "slug">>[] = [
  {
    id: "event-sample-info",
    slugs: {
      es: "ejemplo-sesion-informativa",
      en: "example-information-session",
    },
    startsAt: "2026-10-22T17:00:00+02:00",
    endsAt: "2026-10-22T18:30:00+02:00",
    place: { es: "Lugar por confirmar", en: "Venue to be confirmed" },
    city: "Valencia",
    updatedAt: "2026-09-24",
    cover: {
      es: {
        url: "/images/placeholder-card-3.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 1200,
        height: 750,
      },
      en: {
        url: "/images/placeholder-card-3.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 1200,
        height: 750,
      },
    },
    title: {
      es: "Ejemplo: sesión informativa sobre prácticas",
      en: "Example: internship information session",
    },
    excerpt: {
      es: "Evento de ejemplo para desarrollo. Los eventos reales se publican desde el CMS.",
      en: "Sample event for development. Real events are published from the CMS.",
    },
    body: {
      es: rich(
        p(
          "Este es un evento de ejemplo. Sirve para comprobar cómo se ve una página de evento: fecha, lugar, enlace de inscripción y descripción.",
        ),
      ),
      en: rich(
        p(
          "This is a sample event. It shows how an event page looks: date, place, registration link and description.",
        ),
      ),
    },
  },
  {
    id: "event-sample-online",
    slugs: { es: "ejemplo-charla-online", en: "example-online-talk" },
    startsAt: "2026-06-10T19:00:00+02:00",
    place: { es: "En línea", en: "Online" },
    online: true,
    updatedAt: "2026-09-24",
    cover: {
      es: {
        url: "/images/placeholder-card-4.jpg",
        alt: "Fondo decorativo azul marino con el emblema de IAESTE",
        width: 1200,
        height: 750,
      },
      en: {
        url: "/images/placeholder-card-4.jpg",
        alt: "Decorative navy background with the IAESTE emblem",
        width: 1200,
        height: 750,
      },
    },
    title: {
      es: "Ejemplo: charla en línea",
      en: "Example: online talk",
    },
    excerpt: {
      es: "Evento pasado de ejemplo para desarrollo.",
      en: "Past sample event for development.",
    },
    body: {
      es: rich(p("Evento pasado de ejemplo.")),
      en: rich(p("Past sample event.")),
    },
  },
];

export function eventsFor(locale: Locale): EventItem[] {
  return fixtures.map((fixture) => {
    const doc = localizeDoc(fixture, locale);
    return { ...doc, slug: doc.slugs[locale] };
  });
}
