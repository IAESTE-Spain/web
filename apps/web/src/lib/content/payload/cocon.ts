import type {
  ContactCard,
  Fee,
  Journey,
  PageSection,
  Person,
  Place,
  ScheduleDay,
  StaticPage,
  WorkshopSession,
} from "../types";
import type { MapContext } from "./shared";
import type {
  Maybe,
  WireCoCon,
  WireContactCard,
  WireItem,
  WireJourney,
  WirePeopleSection,
  WirePerson,
  WirePlace,
  WireScheduleSection,
  WireSession,
} from "./wire";
import { mapMedia } from "./media";
import { compact, mapIntro, str } from "./shared";

const COCON_SECTIONS = [
  "information",
  "arrival",
  "programme",
  "workshops",
  "fees",
  "team",
  "policies",
] as const;

function itemsOf(values: Maybe<WireItem[]>) {
  return (values ?? []).flatMap((item) => {
    const title = str(item.title);
    if (!title) return [];
    const description = str(item.description);
    return [description ? { title, description } : { title }];
  });
}

const PLACE_KINDS = ["stay", "workshops", "dinners", "tour"] as const;

function placesOf(values: Maybe<WirePlace[]>): Place[] {
  return (values ?? []).flatMap((wire) => {
    const name = str(wire.name);
    const kind = PLACE_KINDS.find((value) => value === wire.kind);
    if (!name || !kind) return [];
    const routes = (wire.routes ?? []).flatMap((route) => {
      const to = str(route.to);
      const lines = str(route.lines);
      return to && lines ? [{ to, lines }] : [];
    });
    return [
      compact({
        name,
        kind,
        detail: str(wire.detail),
        mapUrl: str(wire.mapUrl),
        routes,
      }),
    ];
  });
}

/** A textarea's lines, trimmed, without the blank ones. */
function linesOf(value: Maybe<string>): string[] {
  return (value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function journeysOf(values: Maybe<WireJourney[]>): Journey[] {
  return (values ?? []).flatMap((wire) => {
    const code = str(wire.code);
    const name = str(wire.name);
    if (!code || !name) return [];
    return [
      compact({
        code,
        name,
        note: str(wire.note),
        duration: str(wire.duration),
        price: str(wire.price),
        steps: linesOf(wire.steps),
      }),
    ];
  });
}

const LEVELS = ["basic", "advanced"] as const;

function sessionsOf(
  values: Maybe<WireSession[]>,
  ctx: MapContext,
): WorkshopSession[] {
  return (values ?? []).flatMap((wire) => {
    const label = str(wire.label);
    if (!label) return [];
    const workshops = (wire.workshops ?? []).flatMap((workshop) => {
      const title = str(workshop.title);
      if (!title) return [];
      return [
        compact({
          title,
          slug: str(workshop.slug),
          leaders: str(workshop.leaders),
          level: LEVELS.find((level) => level === workshop.level),
          description: str(workshop.description),
          image: mapMedia(workshop.image, ctx.mediaOrigin),
        }),
      ];
    });
    return [compact({ label, time: str(wire.time), workshops })];
  });
}

function feeOf(wire: WireCoCon["fees"]): Fee | undefined {
  const amount = str(wire?.amount);
  if (!amount) return undefined;
  return {
    amount,
    included: linesOf(wire?.included),
    excluded: linesOf(wire?.excluded),
  };
}

function mapSchedule(
  id: string,
  section: Maybe<WireScheduleSection>,
): PageSection[] {
  const intro = mapIntro(section);
  const days: ScheduleDay[] = (section?.days ?? []).flatMap((entry) => {
    const day = str(entry.day);
    if (!day) return [];
    const slots = (entry.slots ?? []).flatMap((slot) => {
      const time = str(slot.time);
      const title = str(slot.title);
      return time && title ? [{ time, title }] : [];
    });
    return slots.length > 0 ? [{ day, slots }] : [];
  });
  if (!intro || days.length === 0) return [];
  return [
    compact({
      kind: "schedule" as const,
      id,
      heading: intro.title,
      intro: intro.lead,
      days,
    }),
  ];
}

function mapPerson(wire: WirePerson, ctx: MapContext): Person | undefined {
  const name = str(wire.name);
  if (!name) return undefined;
  return compact({
    name,
    role: str(wire.role),
    phone: str(wire.phone),
    email: str(wire.email),
    photo: mapMedia(wire.photo, ctx.mediaOrigin),
  });
}

function mapContactCard(
  wire: Maybe<WireContactCard>,
  ctx: MapContext,
): ContactCard | undefined {
  const person = wire ? mapPerson(wire, ctx) : undefined;
  if (!person) return undefined;
  return compact({
    ...person,
    title: str(wire?.title),
    description: str(wire?.description),
  });
}

function mapPeople(
  id: string,
  section: Maybe<WirePeopleSection>,
  ctx: MapContext,
): PageSection[] {
  const intro = mapIntro(section);
  const people: Person[] = (section?.members ?? []).flatMap((member) => {
    const person = mapPerson(member, ctx);
    return person ? [person] : [];
  });
  if (!intro || people.length === 0) return [];
  return [
    compact({
      kind: "people" as const,
      id,
      heading: intro.title,
      intro: intro.lead,
      people,
    }),
  ];
}

export function mapCoCon(
  base: StaticPage,
  wire: WireCoCon,
  ctx: MapContext,
): StaticPage {
  return compact({
    ...base,
    notice: str(wire.notice),
    dateline: str(wire.dateline),
    sections: COCON_SECTIONS.flatMap((id) => {
      if (id === "programme") return mapSchedule(id, wire.programme);
      if (id === "team") return mapPeople(id, wire.team, ctx);
      const intro = mapIntro(wire[id]);
      const items = itemsOf(wire[id]?.items);
      const contact =
        id === "policies"
          ? mapContactCard(wire.policies?.contact, ctx)
          : undefined;
      const places =
        id === "information" ? placesOf(wire.information?.places) : [];
      const journeys =
        id === "arrival" ? journeysOf(wire.arrival?.journeys) : [];
      const fee = id === "fees" ? feeOf(wire.fees) : undefined;
      const sessions =
        id === "workshops" ? sessionsOf(wire.workshops?.sessions, ctx) : [];
      const image =
        id === "workshops" || id === "policies"
          ? mapMedia(wire[id]?.pageImage, ctx.mediaOrigin)
          : undefined;
      const empty =
        items.length === 0 &&
        !contact &&
        !fee &&
        places.length === 0 &&
        journeys.length === 0 &&
        sessions.length === 0;
      if (!intro || empty) return [];
      return [
        compact({
          kind: "list" as const,
          id,
          heading: intro.title,
          intro: intro.lead,
          style: "cards" as const,
          items,
          contact,
          places: places.length > 0 ? places : undefined,
          journeys: journeys.length > 0 ? journeys : undefined,
          fee,
          sessions: sessions.length > 0 ? sessions : undefined,
          image,
        }),
      ];
    }),
  });
}
