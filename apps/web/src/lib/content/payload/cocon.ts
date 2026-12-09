import type { PageSection, ScheduleDay, StaticPage } from "../types";
import type { Maybe, WireCoCon, WireItem, WireScheduleSection } from "./wire";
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

export function mapCoCon(base: StaticPage, wire: WireCoCon): StaticPage {
  return compact({
    ...base,
    notice: str(wire.notice),
    sections: COCON_SECTIONS.flatMap((id) => {
      if (id === "programme") return mapSchedule(id, wire.programme);
      const intro = mapIntro(wire[id]);
      const items = itemsOf(wire[id]?.items);
      if (!intro || items.length === 0) return [];
      return [
        compact({
          kind: "list" as const,
          id,
          heading: intro.title,
          intro: intro.lead,
          style: "cards" as const,
          items,
        }),
      ];
    }),
  });
}
