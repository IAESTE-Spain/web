import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

import type { ContactCard, Person } from "@/lib/content";
import { Photo } from "../media/photo";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function CoconTeamBody({ people }: { people: Person[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {people.map((person) => (
        <li key={person.name} className="border-blue border-t-2 pt-4">
          {/* On phones the photo sits beside the name, so the whole team fits in a few screens. */}
          <article className="grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-x-4 sm:block">
            <div className="bg-paper-deep relative aspect-[4/5] max-w-sm overflow-hidden rounded-md sm:rounded-lg">
              {person.photo ? (
                <Photo
                  image={person.photo}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 6rem"
                  className="h-full"
                />
              ) : (
                <span className="type-display text-navy sm:text-display-sm absolute inset-0 grid place-items-center text-xl">
                  {initials(person.name)}
                </span>
              )}
            </div>
            <div>
              <h3 className="text-ink text-lg leading-snug font-bold sm:mt-4">
                {person.name}
              </h3>
              {person.role ? (
                <p className="text-ink mt-0.5 leading-snug">{person.role}</p>
              ) : null}
              <div className="text-ink-soft mt-2 space-y-1 break-words">
                {person.email ? <p>{person.email}</p> : null}
                {person.phone ? <p>{person.phone}</p> : null}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

/** The trust person's card: photo on one side, contact details and text on the other. */
export function CoconContact({
  contact,
  children,
}: {
  contact: ContactCard;
  children: ReactNode;
}) {
  const name = contact.role
    ? `${contact.name} · ${contact.role}`
    : contact.name;

  return (
    <li className="border-blue border-t-2 pt-4 sm:col-span-2">
      {contact.title ? (
        <h3 className="text-ink text-lg font-bold">{contact.title}</h3>
      ) : null}
      <div
        className={cn(
          "mt-4 grid items-start gap-8",
          contact.photo && "sm:grid-cols-2",
        )}
      >
        {contact.photo ? (
          <Photo
            image={contact.photo}
            sizes="(min-width: 640px) 40vw, 90vw"
            className="aspect-[4/5] max-w-sm rounded-lg"
          />
        ) : null}
        <div>
          <p className="text-ink text-lg font-bold">{name}</p>
          <div className="text-ink-soft mt-2 mb-4 space-y-1">
            {contact.email ? <p>{contact.email}</p> : null}
            {contact.phone ? <p>{contact.phone}</p> : null}
          </div>
          {children}
        </div>
      </div>
    </li>
  );
}
