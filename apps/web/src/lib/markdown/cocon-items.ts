import type {
  ContactCard,
  Fee,
  Journey,
  Person,
  Place,
  WorkshopSession,
} from "@/lib/content";
import { list, titledItem } from "./sections";

type Labels = Record<"duration" | "price" | "included" | "excluded", string>;

export function personLine(person: Person): string {
  return [`**${person.name}**`, person.role, person.phone, person.email]
    .filter(Boolean)
    .join(" · ");
}

/** A contact's details, then their text, as the first item of their section. */
export function contactItem(contact: ContactCard): string {
  const details = personLine(contact);
  const text = [contact.title ? details : "", contact.description]
    .filter(Boolean)
    .join("\n\n");
  return titledItem(contact.title ? `**${contact.title}.**` : details, text);
}

/** A place as a linked name, then its detail and the lines that reach it. */
export function placeItem(place: Place): string {
  const name = place.mapUrl
    ? `[**${place.name}**](${place.mapUrl})`
    : `**${place.name}**`;
  const facts = [
    place.detail,
    ...place.routes.map((route) => `${route.to}: ${route.lines}.`),
  ].filter(Boolean);
  return [`- ${name}.`, ...facts].join(" ");
}

/** An airport with its code, when to choose it, then its steps in order. */
export function journeyItem(journey: Journey, t: Labels): string {
  const text = [
    journey.note,
    journey.duration ? `${t.duration}: ${journey.duration}.` : "",
    journey.price ? `${t.price}: ${journey.price}.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const steps = journey.steps
    .map((step, index) => `${String(index + 1)}. ${step}`)
    .join("\n");
  return titledItem(
    `**${journey.code}, ${journey.name}.**`,
    [text, steps].filter(Boolean).join("\n\n"),
  );
}

/** The fee, then what it covers and what it leaves out. */
export function feeItem(fee: Fee, t: Labels): string {
  const parts = [
    [t.included, fee.included],
    [t.excluded, fee.excluded],
  ] as const;
  return titledItem(
    `**${fee.amount}.**`,
    parts
      .filter(([, items]) => items.length > 0)
      .map(([label, items]) => `${label}:\n\n${list([...items])}`)
      .join("\n\n"),
  );
}

/** A workshop session with its workshops, or nothing while none is announced. */
export function sessionItems(sessions: WorkshopSession[]): string[] {
  return sessions.flatMap((session) =>
    session.workshops.length > 0
      ? [
          titledItem(
            `**${session.time ? `${session.label}, ${session.time}` : session.label}.**`,
            list(
              session.workshops.map((workshop) =>
                workshop.leaders
                  ? `${workshop.title}, ${workshop.leaders}`
                  : workshop.title,
              ),
            ),
          ),
        ]
      : [],
  );
}
