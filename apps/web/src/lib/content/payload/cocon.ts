import type {
  ContactCard,
  PageSection,
  Person,
  ScheduleDay,
  StaticPage,
} from "../types";
import type { MapContext } from "./shared";
import type {
  Maybe,
  WireCoCon,
  WireContactCard,
  WireItem,
  WirePeopleSection,
  WirePerson,
  WireScheduleSection,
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
    sections: COCON_SECTIONS.flatMap((id) => {
      if (id === "programme") return mapSchedule(id, wire.programme);
      if (id === "team") return mapPeople(id, wire.team, ctx);
      const intro = mapIntro(wire[id]);
      const items = itemsOf(wire[id]?.items);
      const contact =
        id === "policies"
          ? mapContactCard(wire.policies?.contact, ctx)
          : undefined;
      if (!intro || (items.length === 0 && !contact)) return [];
      return [
        compact({
          kind: "list" as const,
          id,
          heading: intro.title,
          intro: intro.lead,
          style: "cards" as const,
          items,
          contact,
        }),
      ];
    }),
  });
}
