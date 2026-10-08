import type {
  CommitteeRef,
  EventItem,
  Locale,
  Post,
  TeamMember,
} from "../types";
import type { LocalizedDoc } from "./helpers";
import { localizeDoc, p, rich } from "./helpers";
import { tags } from "./post-seed";

/**
 * Development fixtures owned by the Lleida committee, so its site has
 * something to render. The post is ticked for iaeste.es and the event is
 * not, so the post shows on both sites and the event only on Lleida's.
 * Every one is titled «Ejemplo» and describes nothing real.
 */
const lleida: CommitteeRef = { slug: "lleida", name: "IAESTE LC Lleida" };

/** A post the national office also lists on the national blog. */
export type FixturePost = Post & { alsoOnNational?: boolean };

/** A team member, with the committee whose page lists them. */
export type FixtureTeamMember = TeamMember & { committee?: CommitteeRef };

const cover = (file: string) => ({
  es: {
    url: `/images/${file}`,
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
    width: 1200,
    height: 750,
  },
  en: {
    url: `/images/${file}`,
    alt: "Decorative navy background with the IAESTE emblem",
    width: 1200,
    height: 750,
  },
});

const events: LocalizedDoc<Omit<EventItem, "slug">>[] = [
  {
    id: "event-sample-lleida",
    slugs: {
      es: "ejemplo-sesion-informativa-lleida",
      en: "example-information-session-lleida",
    },
    startsAt: "2026-11-12T18:00:00+01:00",
    endsAt: "2026-11-12T19:00:00+01:00",
    place: { es: "Lugar por confirmar", en: "Venue to be confirmed" },
    city: "Lleida",
    committee: lleida,
    updatedAt: "2026-10-08",
    cover: cover("placeholder-card-3.jpg"),
    title: {
      es: "Ejemplo: sesión informativa del comité",
      en: "Example: committee information session",
    },
    excerpt: {
      es: "Evento de ejemplo de un comité local, para desarrollo. Los eventos reales se publican desde el CMS.",
      en: "Sample local committee event for development. Real events are published from the CMS.",
    },
    body: {
      es: rich(
        p(
          "Este es un evento de ejemplo de un comité local. Sale solo en la web del comité, porque la oficina nacional no lo ha marcado para iaeste.es.",
        ),
      ),
      en: rich(
        p(
          "This is a sample local committee event. It shows only on the committee's site, because the national office has not ticked it for iaeste.es.",
        ),
      ),
    },
  },
];

const posts: LocalizedDoc<Omit<FixturePost, "slug">>[] = [
  {
    id: "post-sample-lleida",
    slugs: {
      es: "ejemplo-noticia-del-comite",
      en: "example-committee-news",
    },
    publishedAt: "2026-09-14T09:00:00.000Z",
    updatedAt: "2026-10-08",
    committee: lleida,
    alsoOnNational: true,
    cover: cover("placeholder-card-1.jpg"),
    tags: { es: [tags.committees.es], en: [tags.committees.en] },
    title: {
      es: "Ejemplo: noticia del comité",
      en: "Example: committee news",
    },
    excerpt: {
      es: "Artículo de ejemplo de un comité local, para desarrollo. No describe hechos reales.",
      en: "Sample local committee post for development. It describes nothing real.",
    },
    body: {
      es: rich(
        p(
          "Este es un artículo de ejemplo de un comité local, marcado para salir también en el blog nacional. Sirve para comprobar cómo se ve en los dos sitios.",
        ),
      ),
      en: rich(
        p(
          "This is a sample local committee post, ticked to appear on the national blog too. It shows how it looks on both sites.",
        ),
      ),
    },
  },
];

const team: LocalizedDoc<FixtureTeamMember>[] = [
  {
    id: "team-sample-lleida-1",
    name: { es: "Ejemplo: persona del equipo", en: "Example: team member" },
    role: { es: "Cargo de ejemplo", en: "Example role" },
    committee: lleida,
  },
  {
    id: "team-sample-lleida-2",
    name: {
      es: "Ejemplo: otra persona del equipo",
      en: "Example: another team member",
    },
    role: { es: "Cargo de ejemplo", en: "Example role" },
    committee: lleida,
    photo: {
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
  },
];

export function committeeEventsFor(locale: Locale): EventItem[] {
  return events.map((fixture) => {
    const doc = localizeDoc(fixture, locale);
    return { ...doc, slug: doc.slugs[locale] };
  });
}

export function committeePostsFor(locale: Locale): FixturePost[] {
  return posts.map((fixture) => {
    const doc = localizeDoc(fixture, locale);
    return { ...doc, slug: doc.slugs[locale] };
  });
}

export function teamFor(locale: Locale): FixtureTeamMember[] {
  return team.map((fixture) => localizeDoc(fixture, locale));
}
